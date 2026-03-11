"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const crypto = __importStar(require("crypto"));
const prisma_service_1 = require("../../prisma/prisma.service");
const email_service_1 = require("../email/email.service");
const _prisma_client_1 = require("../../../generated/prisma/client");
let AuthService = class AuthService {
    constructor(prisma, jwtService, configService, emailService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
        this.emailService = emailService;
    }
    get frontendUrl() {
        return (this.configService.get('app.frontendUrl') ||
            process.env.FRONTEND_URL ||
            '');
    }
    async registerBuyer(dto) {
        await this.assertEmailAvailable(dto.email);
        const passwordHash = await bcrypt.hash(dto.password, 12);
        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                passwordHash,
                name: dto.name,
                phoneNumber: dto.phoneNumber,
                role: _prisma_client_1.Role.BUYER,
                buyerProfile: { create: {} },
            },
        });
        const verificationToken = await this.createEmailVerification(user.id);
        await this.emailService.queueEmail('welcome-buyer', {
            to: user.email,
            context: { name: user.name },
        });
        await this.emailService.queueEmail('email-verification', {
            to: user.email,
            context: {
                name: user.name,
                ctaUrl: `${this.frontendUrl}/auth/verify-email?token=${verificationToken}`,
            },
        });
        return this.generateTokens(user.id, user.email, user.role);
    }
    async registerFarmer(dto) {
        await this.assertEmailAvailable(dto.email);
        const passwordHash = await bcrypt.hash(dto.password, 12);
        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                passwordHash,
                name: dto.name,
                phoneNumber: dto.phoneNumber,
                role: _prisma_client_1.Role.FARMER,
                farmerProfile: { create: {} },
            },
        });
        const verificationToken = await this.createEmailVerification(user.id);
        await this.emailService.queueEmail('welcome-farmer', {
            to: user.email,
            context: { name: user.name },
        });
        await this.emailService.queueEmail('email-verification', {
            to: user.email,
            context: {
                name: user.name,
                ctaUrl: `${this.frontendUrl}/auth/verify-email?token=${verificationToken}`,
            },
        });
        return this.generateTokens(user.id, user.email, user.role);
    }
    async completeFarmerProfile(userId, dto) {
        await this.prisma.farmerProfile.update({
            where: { userId },
            data: {
                farmName: dto.farmName,
                farmLocation: dto.farmLocation,
                bio: dto.bio,
                latitude: dto.latitude,
                longitude: dto.longitude,
                crops: dto.crops ?? [],
                tags: dto.tags ?? [],
                profileComplete: true,
            },
        });
        return { message: 'Farmer profile completed successfully' };
    }
    async login(dto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (!user || !user.passwordHash) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        if (!user.isActive)
            throw new common_1.UnauthorizedException('Account is deactivated');
        const passwordMatch = await bcrypt.compare(dto.password, user.passwordHash);
        if (!passwordMatch)
            throw new common_1.UnauthorizedException('Invalid email or password');
        return this.generateTokens(user.id, user.email, user.role);
    }
    async googleAuth(googleUser) {
        let user = await this.prisma.user.findFirst({
            where: {
                OR: [{ googleId: googleUser.googleId }, { email: googleUser.email }],
            },
        });
        if (!user) {
            user = await this.prisma.user.create({
                data: {
                    email: googleUser.email,
                    googleId: googleUser.googleId,
                    name: googleUser.name,
                    avatarUrl: googleUser.avatarUrl,
                    role: _prisma_client_1.Role.BUYER,
                    isVerified: true,
                    buyerProfile: { create: {} },
                },
            });
            await this.emailService.queueEmail('welcome-buyer', {
                to: user.email,
                context: { name: user.name },
            });
        }
        else if (!user.googleId) {
            user = await this.prisma.user.update({
                where: { id: user.id },
                data: {
                    googleId: googleUser.googleId,
                    avatarUrl: googleUser.avatarUrl ?? user.avatarUrl,
                },
            });
        }
        if (!user.isActive)
            throw new common_1.UnauthorizedException('Account is deactivated');
        return this.generateTokens(user.id, user.email, user.role);
    }
    async refresh(userId, rawRefreshToken) {
        const tokenHash = this.hashToken(rawRefreshToken);
        const stored = await this.prisma.refreshToken.findUnique({
            where: { tokenHash },
        });
        if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
            await this.revokeAllUserTokens(userId);
            throw new common_1.UnauthorizedException('Refresh token is invalid or expired');
        }
        if (stored.userId !== userId) {
            await this.revokeAllUserTokens(userId);
            throw new common_1.UnauthorizedException('Token mismatch detected');
        }
        await this.prisma.refreshToken.update({
            where: { id: stored.id },
            data: { revokedAt: new Date() },
        });
        const user = await this.prisma.user.findUniqueOrThrow({
            where: { id: userId },
        });
        return this.generateTokens(user.id, user.email, user.role);
    }
    async logout(userId, rawRefreshToken) {
        if (rawRefreshToken) {
            const tokenHash = this.hashToken(rawRefreshToken);
            await this.prisma.refreshToken
                .update({ where: { tokenHash }, data: { revokedAt: new Date() } })
                .catch(() => { });
        }
        else {
            await this.revokeAllUserTokens(userId);
        }
        return { message: 'Logged out successfully' };
    }
    async forgotPassword(email) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user)
            return { message: 'If that email exists, a reset link has been sent' };
        const rawToken = crypto.randomBytes(32).toString('hex');
        const tokenHash = this.hashToken(rawToken);
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
        await this.prisma.passwordReset.create({
            data: { userId: user.id, tokenHash, expiresAt },
        });
        await this.emailService.queueEmail('password-reset', {
            to: email,
            context: {
                name: user.name,
                ctaUrl: `${this.frontendUrl}/auth/reset-password?token=${rawToken}`,
            },
        });
        return { message: 'If that email exists, a reset link has been sent' };
    }
    async resetPassword(token, newPassword) {
        const tokenHash = this.hashToken(token);
        const reset = await this.prisma.passwordReset.findUnique({
            where: { tokenHash },
        });
        if (!reset)
            throw new common_1.BadRequestException('Invalid or expired reset token');
        if (reset.usedAt)
            throw new common_1.BadRequestException('Reset token has already been used');
        if (reset.expiresAt < new Date())
            throw new common_1.BadRequestException('Reset token has expired');
        const passwordHash = await bcrypt.hash(newPassword, 12);
        await this.prisma.$transaction([
            this.prisma.passwordReset.update({
                where: { id: reset.id },
                data: { usedAt: new Date() },
            }),
            this.prisma.user.update({
                where: { id: reset.userId },
                data: { passwordHash },
            }),
        ]);
        await this.revokeAllUserTokens(reset.userId);
        return { message: 'Password reset successfully' };
    }
    async verifyEmail(token) {
        const verification = await this.prisma.emailVerification.findUnique({
            where: { token },
        });
        if (!verification)
            throw new common_1.BadRequestException('Invalid verification token');
        if (verification.usedAt)
            throw new common_1.BadRequestException('Token already used');
        if (verification.expiresAt < new Date())
            throw new common_1.BadRequestException('Token expired');
        await this.prisma.$transaction([
            this.prisma.emailVerification.update({
                where: { id: verification.id },
                data: { usedAt: new Date() },
            }),
            this.prisma.user.update({
                where: { id: verification.userId },
                data: { isVerified: true },
            }),
        ]);
        return { message: 'Email verified successfully' };
    }
    async getMe(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                phoneNumber: true,
                avatarUrl: true,
                isVerified: true,
                createdAt: true,
                farmerProfile: true,
                buyerProfile: true,
            },
        });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return user;
    }
    async generateTokens(userId, email, role) {
        const payload = { sub: userId, email, role };
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.getOrThrow('jwt.accessSecret'),
                expiresIn: this.configService.get('jwt.accessExpiry', '15m'),
            }),
            this.jwtService.signAsync(payload, {
                secret: this.configService.getOrThrow('jwt.refreshSecret'),
                expiresIn: this.configService.get('jwt.refreshExpiry', '30d'),
            }),
        ]);
        const tokenHash = this.hashToken(refreshToken);
        const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        await this.prisma.refreshToken.create({
            data: { userId, tokenHash, expiresAt },
        });
        return { accessToken, refreshToken };
    }
    hashToken(token) {
        return crypto.createHash('sha256').update(token).digest('hex');
    }
    async revokeAllUserTokens(userId) {
        await this.prisma.refreshToken.updateMany({
            where: { userId, revokedAt: null },
            data: { revokedAt: new Date() },
        });
    }
    async assertEmailAvailable(email) {
        const existing = await this.prisma.user.findUnique({ where: { email } });
        if (existing)
            throw new common_1.ConflictException('Email already in use');
    }
    async createEmailVerification(userId) {
        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        await this.prisma.emailVerification.create({
            data: { userId, token, expiresAt },
        });
        return token;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService,
        email_service_1.EmailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map
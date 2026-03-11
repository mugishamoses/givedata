import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import { EmailService } from '../email/email.service';
import { RegisterBuyerDto } from './dto/register-buyer.dto';
import { RegisterFarmerDto } from './dto/register-farmer.dto';
import { CompleteFarmerProfileDto } from './dto/complete-farmer-profile.dto';
import { LoginDto } from './dto/login.dto';
import { GoogleUser } from './strategies/google.strategy';
import { Role } from '@prisma-client';
export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}
export declare class AuthService {
    private prisma;
    private jwtService;
    private configService;
    private emailService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService, emailService: EmailService);
    private get frontendUrl();
    registerBuyer(dto: RegisterBuyerDto): Promise<AuthTokens>;
    registerFarmer(dto: RegisterFarmerDto): Promise<AuthTokens>;
    completeFarmerProfile(userId: string, dto: CompleteFarmerProfileDto): Promise<{
        message: string;
    }>;
    login(dto: LoginDto): Promise<AuthTokens>;
    googleAuth(googleUser: GoogleUser): Promise<AuthTokens>;
    refresh(userId: string, rawRefreshToken: string): Promise<AuthTokens>;
    logout(userId: string, rawRefreshToken?: string): Promise<{
        message: string;
    }>;
    forgotPassword(email: string): Promise<{
        message: string;
    }>;
    resetPassword(token: string, newPassword: string): Promise<{
        message: string;
    }>;
    verifyEmail(token: string): Promise<{
        message: string;
    }>;
    getMe(userId: string): Promise<{
        id: string;
        email: string;
        role: Role;
        name: string;
        phoneNumber: string | null;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: Date;
        farmerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            bio: string | null;
            farmName: string | null;
            farmLocation: string | null;
            latitude: number | null;
            longitude: number | null;
            crops: string[];
            tags: string[];
            verificationStatus: string;
            rating: number;
            reviewCount: number;
            completedOrderCount: number;
            profileComplete: boolean;
            userId: string;
        } | null;
        buyerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            preferences: string[];
            location: string | null;
            userId: string;
        } | null;
    }>;
    private generateTokens;
    private hashToken;
    private revokeAllUserTokens;
    private assertEmailAvailable;
    private createEmailVerification;
}

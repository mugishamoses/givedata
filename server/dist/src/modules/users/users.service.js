"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const _prisma_client_1 = require("../../../generated/prisma/client");
let UsersService = class UsersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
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
                buyerProfile: {
                    select: { location: true, preferences: true },
                },
            },
        });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        if (user.role === _prisma_client_1.Role.BUYER) {
            const [ordersCount, negotiationsCount] = await Promise.all([
                this.prisma.order.count({ where: { buyerId: id } }),
                this.prisma.negotiationSession.count({ where: { buyerId: id } }),
            ]);
            return { ...user, ordersCount, negotiationsCount };
        }
        return user;
    }
    async update(id, dto) {
        const { location, ...userFields } = dto;
        return this.prisma.user.update({
            where: { id },
            data: {
                ...userFields,
                ...(location !== undefined && {
                    buyerProfile: { update: { location } },
                }),
            },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                phoneNumber: true,
                avatarUrl: true,
                isVerified: true,
                updatedAt: true,
            },
        });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map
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
exports.FarmerProfilesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let FarmerProfilesService = class FarmerProfilesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findPublicProfile(userId) {
        const profile = await this.prisma.farmerProfile.findUnique({
            where: { userId },
            include: {
                user: {
                    select: { id: true, name: true, avatarUrl: true, createdAt: true },
                },
            },
        });
        if (!profile)
            throw new common_1.NotFoundException('Farmer profile not found');
        const activeListingCount = await this.prisma.product.count({
            where: { farmerId: userId, status: 'ACTIVE' },
        });
        return { ...profile, activeListingCount };
    }
    async getFeatured() {
        return this.prisma.farmerProfile.findMany({
            where: { profileComplete: true, rating: { gt: 0 } },
            orderBy: [{ rating: 'desc' }, { completedOrderCount: 'desc' }],
            take: 8,
            include: {
                user: { select: { id: true, name: true, avatarUrl: true } },
            },
        });
    }
    async update(userId, dto) {
        return this.prisma.farmerProfile.update({
            where: { userId },
            data: dto,
        });
    }
};
exports.FarmerProfilesService = FarmerProfilesService;
exports.FarmerProfilesService = FarmerProfilesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FarmerProfilesService);
//# sourceMappingURL=farmer-profiles.service.js.map
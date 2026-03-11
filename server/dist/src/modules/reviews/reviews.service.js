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
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const _prisma_client_1 = require("../../../generated/prisma/client");
let ReviewsService = class ReviewsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(reviewerId, dto) {
        const order = await this.prisma.order.findUnique({
            where: { id: dto.orderId },
            include: { session: true },
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.buyerId !== reviewerId) {
            throw new common_1.ForbiddenException('Only the buyer can review this order');
        }
        if (order.status !== _prisma_client_1.OrderStatus.DELIVERED) {
            throw new common_1.BadRequestException('Can only review delivered orders');
        }
        const existing = await this.prisma.review.findUnique({
            where: { orderId: dto.orderId },
        });
        if (existing) {
            throw new common_1.BadRequestException('You have already reviewed this order');
        }
        const farmerId = order.farmerId;
        const review = await this.prisma.review.create({
            data: {
                orderId: dto.orderId,
                reviewerId,
                farmerId,
                rating: dto.rating,
                comment: dto.comment,
            },
        });
        const allReviews = await this.prisma.review.findMany({
            where: { farmerId },
            select: { rating: true },
        });
        const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
        await this.prisma.farmerProfile.update({
            where: { userId: farmerId },
            data: {
                rating: avgRating,
                reviewCount: allReviews.length,
            },
        });
        return review;
    }
    async findByFarmer(farmerId, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [reviews, total] = await Promise.all([
            this.prisma.review.findMany({
                where: { farmerId },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    reviewer: { select: { id: true, name: true, avatarUrl: true } },
                },
            }),
            this.prisma.review.count({ where: { farmerId } }),
        ]);
        return {
            data: reviews,
            meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async findByOrder(orderId) {
        return this.prisma.review.findUnique({
            where: { orderId },
            include: {
                reviewer: { select: { id: true, name: true, avatarUrl: true } },
            },
        });
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map
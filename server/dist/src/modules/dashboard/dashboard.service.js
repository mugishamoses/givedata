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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const _prisma_client_1 = require("../../../generated/prisma/client");
let DashboardService = class DashboardService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getFarmerDashboard(farmerId) {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const [activeListingCount, pendingNegotiationsCount, farmerProfile, thisMonthRevenue, recentOrders,] = await Promise.all([
            this.prisma.product.count({
                where: { farmerId, status: _prisma_client_1.ListingStatus.ACTIVE },
            }),
            this.prisma.negotiationSession.count({
                where: {
                    farmerId,
                    status: {
                        in: [
                            _prisma_client_1.NegotiationStatus.INITIATED,
                            _prisma_client_1.NegotiationStatus.NEGOTIATING,
                            _prisma_client_1.NegotiationStatus.PRICE_PROPOSED,
                        ],
                    },
                },
            }),
            this.prisma.farmerProfile.findUnique({
                where: { userId: farmerId },
                select: { completedOrderCount: true, rating: true, reviewCount: true },
            }),
            this.prisma.order.aggregate({
                where: {
                    farmerId,
                    paymentStatus: _prisma_client_1.PaymentStatus.PAID,
                    confirmedAt: { gte: startOfMonth },
                },
                _sum: { totalAmount: true },
            }),
            this.prisma.order.findMany({
                where: { farmerId },
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: {
                    buyer: { select: { id: true, name: true, avatarUrl: true } },
                    session: {
                        include: { product: { select: { name: true, images: true } } },
                    },
                },
            }),
        ]);
        return {
            activeListingCount,
            pendingNegotiationsCount,
            completedOrderCount: farmerProfile?.completedOrderCount ?? 0,
            rating: farmerProfile?.rating ?? 0,
            reviewCount: farmerProfile?.reviewCount ?? 0,
            thisMonthRevenue: Number(thisMonthRevenue._sum.totalAmount ?? 0),
            recentOrders,
        };
    }
    async getBuyerDashboard(buyerId) {
        const [activeNegotiationsCount, pendingOrdersCount, totalOrdersCount, recentOrders,] = await Promise.all([
            this.prisma.negotiationSession.count({
                where: {
                    buyerId,
                    status: {
                        in: [
                            _prisma_client_1.NegotiationStatus.INITIATED,
                            _prisma_client_1.NegotiationStatus.NEGOTIATING,
                            _prisma_client_1.NegotiationStatus.PRICE_PROPOSED,
                            _prisma_client_1.NegotiationStatus.BUYER_APPROVED,
                        ],
                    },
                },
            }),
            this.prisma.order.count({
                where: {
                    buyerId,
                    status: {
                        in: [
                            _prisma_client_1.OrderStatus.PENDING,
                            _prisma_client_1.OrderStatus.CONFIRMED,
                            _prisma_client_1.OrderStatus.DISPATCHED,
                        ],
                    },
                },
            }),
            this.prisma.order.count({
                where: { buyerId },
            }),
            this.prisma.order.findMany({
                where: { buyerId },
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: {
                    farmer: { select: { id: true, name: true, avatarUrl: true } },
                    session: {
                        include: { product: { select: { name: true, images: true } } },
                    },
                },
            }),
        ]);
        return {
            activeNegotiationsCount,
            pendingOrdersCount,
            totalOrdersCount,
            recentOrders,
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map
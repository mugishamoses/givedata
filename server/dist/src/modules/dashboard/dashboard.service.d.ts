import { PrismaService } from '../../prisma/prisma.service';
import { NegotiationStatus, OrderStatus, PaymentStatus } from '@prisma-client';
export declare class DashboardService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getFarmerDashboard(farmerId: string): Promise<{
        activeListingCount: number;
        pendingNegotiationsCount: number;
        completedOrderCount: number;
        rating: number;
        reviewCount: number;
        thisMonthRevenue: number;
        recentOrders: ({
            buyer: {
                id: string;
                name: string;
                avatarUrl: string | null;
            };
            session: {
                product: {
                    name: string;
                    images: string[];
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                farmerId: string;
                status: NegotiationStatus;
                buyerId: string;
                productId: string;
                agreedPrice: import("@prisma/client-runtime-utils").Decimal | null;
                agreedQuantity: number | null;
                lastMessageAt: Date | null;
                lastMessagePreview: string | null;
                buyerUnreadCount: number;
                farmerUnreadCount: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            farmerId: string;
            pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
            status: OrderStatus;
            buyerId: string;
            orderNumber: string;
            sessionId: string;
            addressId: string | null;
            deliveryAddressSnapshot: import("@prisma/client/runtime/client").JsonValue;
            quantity: number;
            subtotal: import("@prisma/client-runtime-utils").Decimal;
            platformFee: import("@prisma/client-runtime-utils").Decimal;
            totalAmount: import("@prisma/client-runtime-utils").Decimal;
            paymentMethod: import("@prisma-client").PaymentMethod;
            paymentStatus: PaymentStatus;
            stripePaymentIntentId: string | null;
            flutterwaveTxRef: string | null;
            deliveryDate: Date | null;
            placedAt: Date;
            confirmedAt: Date | null;
            dispatchedAt: Date | null;
            deliveredAt: Date | null;
            cancelledAt: Date | null;
        })[];
    }>;
    getBuyerDashboard(buyerId: string): Promise<{
        activeNegotiationsCount: number;
        pendingOrdersCount: number;
        totalOrdersCount: number;
        recentOrders: ({
            farmer: {
                id: string;
                name: string;
                avatarUrl: string | null;
            };
            session: {
                product: {
                    name: string;
                    images: string[];
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                farmerId: string;
                status: NegotiationStatus;
                buyerId: string;
                productId: string;
                agreedPrice: import("@prisma/client-runtime-utils").Decimal | null;
                agreedQuantity: number | null;
                lastMessageAt: Date | null;
                lastMessagePreview: string | null;
                buyerUnreadCount: number;
                farmerUnreadCount: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            farmerId: string;
            pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
            status: OrderStatus;
            buyerId: string;
            orderNumber: string;
            sessionId: string;
            addressId: string | null;
            deliveryAddressSnapshot: import("@prisma/client/runtime/client").JsonValue;
            quantity: number;
            subtotal: import("@prisma/client-runtime-utils").Decimal;
            platformFee: import("@prisma/client-runtime-utils").Decimal;
            totalAmount: import("@prisma/client-runtime-utils").Decimal;
            paymentMethod: import("@prisma-client").PaymentMethod;
            paymentStatus: PaymentStatus;
            stripePaymentIntentId: string | null;
            flutterwaveTxRef: string | null;
            deliveryDate: Date | null;
            placedAt: Date;
            confirmedAt: Date | null;
            dispatchedAt: Date | null;
            deliveredAt: Date | null;
            cancelledAt: Date | null;
        })[];
    }>;
}

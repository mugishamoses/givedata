import { DashboardService } from './dashboard.service';
import { JwtPayload } from '../../common/types/jwt-payload.type';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getFarmerDashboard(user: JwtPayload): Promise<{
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
                status: import("@prisma-client").NegotiationStatus;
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
            status: import("@prisma-client").OrderStatus;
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
            paymentStatus: import("@prisma-client").PaymentStatus;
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
    getBuyerDashboard(user: JwtPayload): Promise<{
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
                status: import("@prisma-client").NegotiationStatus;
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
            status: import("@prisma-client").OrderStatus;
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
            paymentStatus: import("@prisma-client").PaymentStatus;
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

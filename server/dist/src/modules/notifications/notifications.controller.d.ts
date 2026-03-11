import { NotificationsService } from './notifications.service';
import { JwtPayload } from '../../common/types/jwt-payload.type';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findAll(user: JwtPayload, page?: number, limit?: number, unreadOnly?: boolean): Promise<{
        data: {
            id: string;
            createdAt: Date;
            userId: string;
            data: import("@prisma/client/runtime/client").JsonValue | null;
            type: import("../../../generated/prisma/enums").NotificationType;
            title: string;
            body: string;
            isRead: boolean;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
            totalUnread: number;
        };
    }>;
    markRead(id: string, user: JwtPayload): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        data: import("@prisma/client/runtime/client").JsonValue | null;
        type: import("../../../generated/prisma/enums").NotificationType;
        title: string;
        body: string;
        isRead: boolean;
    } | null>;
    markAllRead(user: JwtPayload): Promise<import("../../../generated/prisma/internal/prismaNamespace").BatchPayload>;
    registerDeviceToken(user: JwtPayload, body: {
        token: string;
        platform: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        token: string;
        platform: string;
    }>;
}

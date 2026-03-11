import { Queue } from 'bullmq';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '@prisma-client';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { ChatGateway } from '../../gateways/chat.gateway';
export declare class NotificationsService {
    private readonly prisma;
    private readonly notificationQueue;
    private readonly chatGateway;
    constructor(prisma: PrismaService, notificationQueue: Queue, chatGateway: ChatGateway);
    createAndDispatch(userId: string, dto: CreateNotificationDto): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        data: import("@prisma/client/runtime/client").JsonValue | null;
        type: import("@prisma-client").NotificationType;
        title: string;
        body: string;
        isRead: boolean;
    }>;
    findAll(userId: string, page?: number, limit?: number, unreadOnly?: boolean): Promise<{
        data: {
            id: string;
            createdAt: Date;
            userId: string;
            data: import("@prisma/client/runtime/client").JsonValue | null;
            type: import("@prisma-client").NotificationType;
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
    markRead(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        data: import("@prisma/client/runtime/client").JsonValue | null;
        type: import("@prisma-client").NotificationType;
        title: string;
        body: string;
        isRead: boolean;
    } | null>;
    markAllRead(userId: string): Promise<Prisma.BatchPayload>;
    registerDeviceToken(userId: string, token: string, platform: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        token: string;
        platform: string;
    }>;
}

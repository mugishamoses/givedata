import { NotificationType } from '@prisma-client';
export declare class CreateNotificationDto {
    type: NotificationType;
    title: string;
    body: string;
    data?: Record<string, any>;
}

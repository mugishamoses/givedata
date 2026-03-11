import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { PrismaService } from '../../prisma/prisma.service';
import { FcmService } from './fcm.service';
interface NotificationJobData {
    userId: string;
    notification: {
        title: string;
        body: string;
        data?: Record<string, unknown>;
    };
}
export declare class NotificationsProcessor extends WorkerHost {
    private readonly prisma;
    private readonly fcmService;
    constructor(prisma: PrismaService, fcmService: FcmService);
    process(job: Job<NotificationJobData>): Promise<void>;
}
export {};

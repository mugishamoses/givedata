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
exports.NotificationsProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const prisma_service_1 = require("../../prisma/prisma.service");
const fcm_service_1 = require("./fcm.service");
let NotificationsProcessor = class NotificationsProcessor extends bullmq_1.WorkerHost {
    constructor(prisma, fcmService) {
        super();
        this.prisma = prisma;
        this.fcmService = fcmService;
    }
    async process(job) {
        const { userId, notification } = job.data;
        const deviceTokens = await this.prisma.deviceToken.findMany({
            where: { userId },
        });
        if (!deviceTokens.length)
            return;
        const pushData = {};
        if (notification.data) {
            Object.entries(notification.data).forEach(([key, value]) => {
                pushData[key] = String(value);
            });
        }
        const results = await Promise.allSettled(deviceTokens.map((dt) => this.fcmService.sendPush(dt.token, { title: notification.title, body: notification.body }, pushData)));
        const expiredTokens = [];
        results.forEach((result, index) => {
            if (result.status === 'fulfilled' && result.value.expired) {
                expiredTokens.push(deviceTokens[index].token);
            }
        });
        if (expiredTokens.length > 0) {
            await this.prisma.deviceToken.deleteMany({
                where: { token: { in: expiredTokens } },
            });
        }
    }
};
exports.NotificationsProcessor = NotificationsProcessor;
exports.NotificationsProcessor = NotificationsProcessor = __decorate([
    (0, bullmq_1.Processor)('notification-queue'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        fcm_service_1.FcmService])
], NotificationsProcessor);
//# sourceMappingURL=notifications.processor.js.map
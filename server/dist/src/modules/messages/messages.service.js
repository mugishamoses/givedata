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
exports.MessagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const _prisma_client_1 = require("../../../generated/prisma/client");
let MessagesService = class MessagesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(sessionId, senderId, senderRole, dto) {
        const session = await this.prisma.negotiationSession.findUnique({
            where: { id: sessionId },
        });
        if (!session)
            throw new common_1.NotFoundException('Session not found');
        if (session.buyerId !== senderId && session.farmerId !== senderId) {
            throw new common_1.ForbiddenException('Not a participant');
        }
        const message = await this.prisma.chatMessage.create({
            data: {
                sessionId,
                senderId,
                senderRole,
                type: dto.type,
                text: dto.text,
                voiceNoteUrl: dto.voiceNoteUrl,
                voiceNoteDurationSecs: dto.voiceNoteDurationSecs,
                imageUrl: dto.imageUrl,
            },
            include: {
                sender: { select: { id: true, name: true, avatarUrl: true } },
            },
        });
        const preview = this.buildPreview(dto);
        const isToFarmer = senderRole === _prisma_client_1.Role.BUYER;
        await this.prisma.negotiationSession.update({
            where: { id: sessionId },
            data: {
                lastMessageAt: message.createdAt,
                lastMessagePreview: preview,
                ...(isToFarmer
                    ? { farmerUnreadCount: { increment: 1 } }
                    : { buyerUnreadCount: { increment: 1 } }),
            },
        });
        return message;
    }
    async markRead(sessionId, userId, role) {
        await this.prisma.chatMessage.updateMany({
            where: { sessionId, senderId: { not: userId }, readByRecipient: false },
            data: { readByRecipient: true },
        });
        await this.prisma.negotiationSession.update({
            where: { id: sessionId },
            data: role === _prisma_client_1.Role.BUYER
                ? { buyerUnreadCount: 0 }
                : { farmerUnreadCount: 0 },
        });
    }
    async findBySession(sessionId, cursor, limit = 20) {
        const messages = await this.prisma.chatMessage.findMany({
            where: { sessionId },
            orderBy: { createdAt: 'asc' },
            take: limit + 1,
            ...(cursor && { cursor: { id: cursor }, skip: 1 }),
            include: {
                sender: { select: { id: true, name: true, avatarUrl: true } },
                priceProposal: true,
            },
        });
        const hasMore = messages.length > limit;
        const items = hasMore ? messages.slice(0, limit) : messages;
        const nextCursor = hasMore ? items[items.length - 1].id : undefined;
        return { items, nextCursor, hasMore };
    }
    buildPreview(dto) {
        switch (dto.type) {
            case _prisma_client_1.MessageType.VOICE_NOTE:
                return '🎵 Voice note';
            case _prisma_client_1.MessageType.IMAGE:
                return '📷 Image';
            case _prisma_client_1.MessageType.PRICE_PROPOSAL:
                return '💰 Price proposal';
            case _prisma_client_1.MessageType.SYSTEM:
                return dto.text ?? 'System message';
            default:
                return dto.text?.substring(0, 100) ?? '';
        }
    }
};
exports.MessagesService = MessagesService;
exports.MessagesService = MessagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MessagesService);
//# sourceMappingURL=messages.service.js.map
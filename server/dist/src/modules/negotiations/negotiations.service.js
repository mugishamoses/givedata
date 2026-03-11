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
exports.NegotiationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const negotiations_state_machine_1 = require("./negotiations.state-machine");
const _prisma_client_1 = require("../../../generated/prisma/client");
let NegotiationsService = class NegotiationsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(buyerId, dto) {
        const product = await this.prisma.product.findUnique({
            where: { id: dto.productId },
        });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        const existing = await this.prisma.negotiationSession.findFirst({
            where: { buyerId, farmerId: product.farmerId, productId: dto.productId },
        });
        if (existing)
            return existing;
        return this.prisma.negotiationSession.create({
            data: {
                buyerId,
                farmerId: product.farmerId,
                productId: dto.productId,
                status: _prisma_client_1.NegotiationStatus.INITIATED,
            },
            include: { product: true },
        });
    }
    async findAllForUser(userId, role, status) {
        const where = {
            ...(role === _prisma_client_1.Role.BUYER ? { buyerId: userId } : { farmerId: userId }),
            ...(status && { status }),
        };
        return this.prisma.negotiationSession.findMany({
            where,
            orderBy: [{ lastMessageAt: 'desc' }, { createdAt: 'desc' }],
            include: {
                product: {
                    select: {
                        id: true,
                        name: true,
                        images: true,
                        pricePerUnit: true,
                        unit: true,
                    },
                },
                buyer: { select: { id: true, name: true, avatarUrl: true } },
                farmer: { select: { id: true, name: true, avatarUrl: true } },
            },
        });
    }
    async findOne(id, userId) {
        const session = await this.prisma.negotiationSession.findUnique({
            where: { id },
            include: {
                product: true,
                buyer: { select: { id: true, name: true, avatarUrl: true } },
                farmer: { select: { id: true, name: true, avatarUrl: true } },
                messages: {
                    orderBy: { createdAt: 'asc' },
                    take: 30,
                    include: { priceProposal: true },
                },
                proposals: { orderBy: { createdAt: 'desc' }, take: 5 },
            },
        });
        if (!session)
            throw new common_1.NotFoundException('Negotiation session not found');
        this.assertParticipant(session, userId);
        return session;
    }
    async updateStatus(id, userId, dto) {
        const session = await this.prisma.negotiationSession.findUnique({
            where: { id },
        });
        if (!session)
            throw new common_1.NotFoundException('Session not found');
        this.assertParticipant(session, userId);
        (0, negotiations_state_machine_1.validateTransition)(session.status, dto.status);
        return this.prisma.negotiationSession.update({
            where: { id },
            data: { status: dto.status },
        });
    }
    async verifyParticipant(sessionId, userId) {
        const session = await this.prisma.negotiationSession.findUnique({
            where: { id: sessionId },
        });
        if (!session)
            throw new common_1.NotFoundException('Session not found');
        this.assertParticipant(session, userId);
    }
    assertParticipant(session, userId) {
        if (session.buyerId !== userId && session.farmerId !== userId) {
            throw new common_1.ForbiddenException('You are not a participant in this session');
        }
    }
};
exports.NegotiationsService = NegotiationsService;
exports.NegotiationsService = NegotiationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NegotiationsService);
//# sourceMappingURL=negotiations.service.js.map
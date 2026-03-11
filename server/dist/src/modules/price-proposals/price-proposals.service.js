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
exports.PriceProposalsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const respond_proposal_dto_1 = require("./dto/respond-proposal.dto");
const negotiations_state_machine_1 = require("../negotiations/negotiations.state-machine");
const _prisma_client_1 = require("../../../generated/prisma/client");
let PriceProposalsService = class PriceProposalsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(sessionId, proposedByUserId, proposedBy, dto) {
        const session = await this.prisma.negotiationSession.findUnique({
            where: { id: sessionId },
        });
        if (!session)
            throw new common_1.NotFoundException('Session not found');
        if (session.buyerId !== proposedByUserId &&
            session.farmerId !== proposedByUserId) {
            throw new common_1.ForbiddenException('Not a participant');
        }
        const pending = await this.prisma.priceProposal.findFirst({
            where: { sessionId, status: _prisma_client_1.ProposalStatus.PENDING },
        });
        if (pending)
            throw new common_1.ConflictException('A pending proposal already exists');
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        const proposal = await this.prisma.priceProposal.create({
            data: {
                sessionId,
                proposedByUserId,
                proposedBy,
                proposedPrice: dto.proposedPrice,
                proposedQuantity: dto.proposedQuantity,
                note: dto.note,
                expiresAt,
            },
        });
        await this.prisma.chatMessage.create({
            data: {
                sessionId,
                senderId: proposedByUserId,
                senderRole: proposedBy,
                type: _prisma_client_1.MessageType.PRICE_PROPOSAL,
                priceProposalId: proposal.id,
                text: `Price proposal: ${dto.proposedPrice} per unit × ${dto.proposedQuantity} units`,
            },
        });
        (0, negotiations_state_machine_1.validateTransition)(session.status, _prisma_client_1.NegotiationStatus.PRICE_PROPOSED);
        await this.prisma.negotiationSession.update({
            where: { id: sessionId },
            data: {
                status: _prisma_client_1.NegotiationStatus.PRICE_PROPOSED,
                lastMessageAt: new Date(),
            },
        });
        return proposal;
    }
    async respond(sessionId, proposalId, userId, userRole, dto) {
        const proposal = await this.prisma.priceProposal.findUnique({
            where: { id: proposalId },
        });
        if (!proposal || proposal.sessionId !== sessionId) {
            throw new common_1.NotFoundException('Proposal not found');
        }
        if (proposal.status !== _prisma_client_1.ProposalStatus.PENDING) {
            throw new common_1.BadRequestException('Proposal is no longer pending');
        }
        if (proposal.proposedByUserId === userId) {
            throw new common_1.ForbiddenException('Cannot respond to your own proposal');
        }
        const session = await this.prisma.negotiationSession.findUniqueOrThrow({
            where: { id: sessionId },
        });
        if (dto.action === respond_proposal_dto_1.ProposalAction.ACCEPT) {
            (0, negotiations_state_machine_1.validateTransition)(session.status, _prisma_client_1.NegotiationStatus.BUYER_APPROVED);
            await this.prisma.$transaction([
                this.prisma.priceProposal.update({
                    where: { id: proposalId },
                    data: { status: _prisma_client_1.ProposalStatus.ACCEPTED },
                }),
                this.prisma.negotiationSession.update({
                    where: { id: sessionId },
                    data: {
                        status: _prisma_client_1.NegotiationStatus.BUYER_APPROVED,
                        agreedPrice: proposal.proposedPrice,
                        agreedQuantity: proposal.proposedQuantity,
                    },
                }),
                this.prisma.chatMessage.create({
                    data: {
                        sessionId,
                        senderId: userId,
                        senderRole: userRole,
                        type: _prisma_client_1.MessageType.SYSTEM,
                        text: `✅ Offer accepted — ${proposal.proposedPrice.toString()} per unit × ${proposal.proposedQuantity} units`,
                    },
                }),
            ]);
        }
        else {
            (0, negotiations_state_machine_1.validateTransition)(session.status, _prisma_client_1.NegotiationStatus.NEGOTIATING);
            await this.prisma.$transaction([
                this.prisma.priceProposal.update({
                    where: { id: proposalId },
                    data: { status: _prisma_client_1.ProposalStatus.DECLINED },
                }),
                this.prisma.negotiationSession.update({
                    where: { id: sessionId },
                    data: { status: _prisma_client_1.NegotiationStatus.NEGOTIATING },
                }),
                this.prisma.chatMessage.create({
                    data: {
                        sessionId,
                        senderId: userId,
                        senderRole: userRole,
                        type: _prisma_client_1.MessageType.SYSTEM,
                        text: '❌ Offer declined — continue negotiating',
                    },
                }),
            ]);
        }
        return { message: `Proposal ${dto.action}ed` };
    }
    async findBySession(sessionId) {
        return this.prisma.priceProposal.findMany({
            where: { sessionId },
            orderBy: { createdAt: 'desc' },
        });
    }
};
exports.PriceProposalsService = PriceProposalsService;
exports.PriceProposalsService = PriceProposalsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PriceProposalsService);
//# sourceMappingURL=price-proposals.service.js.map
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePriceProposalDto } from './dto/create-price-proposal.dto';
import { RespondProposalDto } from './dto/respond-proposal.dto';
import { Role, ProposalStatus } from '@prisma-client';
export declare class PriceProposalsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(sessionId: string, proposedByUserId: string, proposedBy: Role, dto: CreatePriceProposalDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: ProposalStatus;
        expiresAt: Date;
        sessionId: string;
        proposedPrice: import("@prisma/client-runtime-utils").Decimal;
        proposedQuantity: number;
        note: string | null;
        proposedByUserId: string;
        proposedBy: Role;
    }>;
    respond(sessionId: string, proposalId: string, userId: string, userRole: Role, dto: RespondProposalDto): Promise<{
        message: string;
    }>;
    findBySession(sessionId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: ProposalStatus;
        expiresAt: Date;
        sessionId: string;
        proposedPrice: import("@prisma/client-runtime-utils").Decimal;
        proposedQuantity: number;
        note: string | null;
        proposedByUserId: string;
        proposedBy: Role;
    }[]>;
}

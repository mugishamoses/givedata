import { PriceProposalsService } from './price-proposals.service';
import { CreatePriceProposalDto } from './dto/create-price-proposal.dto';
import { RespondProposalDto } from './dto/respond-proposal.dto';
import { JwtPayload } from '../../common/types/jwt-payload.type';
export declare class PriceProposalsController {
    private proposalsService;
    constructor(proposalsService: PriceProposalsService);
    findBySession(sessionId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../../../generated/prisma/enums").ProposalStatus;
        expiresAt: Date;
        sessionId: string;
        proposedPrice: import("@prisma/client-runtime-utils").Decimal;
        proposedQuantity: number;
        note: string | null;
        proposedByUserId: string;
        proposedBy: import("../../../generated/prisma/enums").Role;
    }[]>;
    create(sessionId: string, user: JwtPayload, dto: CreatePriceProposalDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../../../generated/prisma/enums").ProposalStatus;
        expiresAt: Date;
        sessionId: string;
        proposedPrice: import("@prisma/client-runtime-utils").Decimal;
        proposedQuantity: number;
        note: string | null;
        proposedByUserId: string;
        proposedBy: import("../../../generated/prisma/enums").Role;
    }>;
    respond(sessionId: string, proposalId: string, user: JwtPayload, dto: RespondProposalDto): Promise<{
        message: string;
    }>;
}

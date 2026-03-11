import { NegotiationsService } from './negotiations.service';
import { CreateNegotiationDto } from './dto/create-negotiation.dto';
import { UpdateNegotiationStatusDto } from './dto/update-negotiation-status.dto';
import { JwtPayload } from '../../common/types/jwt-payload.type';
import { NegotiationStatus } from '@prisma-client';
export declare class NegotiationsController {
    private negotiationsService;
    constructor(negotiationsService: NegotiationsService);
    create(user: JwtPayload, dto: CreateNegotiationDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        farmerId: string;
        status: NegotiationStatus;
        buyerId: string;
        productId: string;
        agreedPrice: import("@prisma/client-runtime-utils").Decimal | null;
        agreedQuantity: number | null;
        lastMessageAt: Date | null;
        lastMessagePreview: string | null;
        buyerUnreadCount: number;
        farmerUnreadCount: number;
    }>;
    findAll(user: JwtPayload, status?: NegotiationStatus): Promise<({
        farmer: {
            id: string;
            name: string;
            avatarUrl: string | null;
        };
        product: {
            id: string;
            name: string;
            pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
            unit: string;
            images: string[];
        };
        buyer: {
            id: string;
            name: string;
            avatarUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        farmerId: string;
        status: NegotiationStatus;
        buyerId: string;
        productId: string;
        agreedPrice: import("@prisma/client-runtime-utils").Decimal | null;
        agreedQuantity: number | null;
        lastMessageAt: Date | null;
        lastMessagePreview: string | null;
        buyerUnreadCount: number;
        farmerUnreadCount: number;
    })[]>;
    findOne(id: string, user: JwtPayload): Promise<{
        farmer: {
            id: string;
            name: string;
            avatarUrl: string | null;
        };
        product: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tags: string[];
            farmerId: string;
            description: string | null;
            category: import("@prisma-client").ProductCategory;
            pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
            unit: string;
            quantityAvailable: number;
            minimumOrder: number;
            images: string[];
            status: import("@prisma-client").ListingStatus;
            expiresAt: Date | null;
            viewCount: number;
        };
        buyer: {
            id: string;
            name: string;
            avatarUrl: string | null;
        };
        messages: ({
            priceProposal: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import("@prisma-client").ProposalStatus;
                expiresAt: Date;
                sessionId: string;
                proposedPrice: import("@prisma/client-runtime-utils").Decimal;
                proposedQuantity: number;
                note: string | null;
                proposedByUserId: string;
                proposedBy: import("@prisma-client").Role;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            sessionId: string;
            senderRole: import("@prisma-client").Role;
            type: import("@prisma-client").MessageType;
            text: string | null;
            voiceNoteUrl: string | null;
            voiceNoteDurationSecs: number | null;
            imageUrl: string | null;
            readByRecipient: boolean;
            senderId: string;
            priceProposalId: string | null;
        })[];
        proposals: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("@prisma-client").ProposalStatus;
            expiresAt: Date;
            sessionId: string;
            proposedPrice: import("@prisma/client-runtime-utils").Decimal;
            proposedQuantity: number;
            note: string | null;
            proposedByUserId: string;
            proposedBy: import("@prisma-client").Role;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        farmerId: string;
        status: NegotiationStatus;
        buyerId: string;
        productId: string;
        agreedPrice: import("@prisma/client-runtime-utils").Decimal | null;
        agreedQuantity: number | null;
        lastMessageAt: Date | null;
        lastMessagePreview: string | null;
        buyerUnreadCount: number;
        farmerUnreadCount: number;
    }>;
    updateStatus(id: string, user: JwtPayload, dto: UpdateNegotiationStatusDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        farmerId: string;
        status: NegotiationStatus;
        buyerId: string;
        productId: string;
        agreedPrice: import("@prisma/client-runtime-utils").Decimal | null;
        agreedQuantity: number | null;
        lastMessageAt: Date | null;
        lastMessagePreview: string | null;
        buyerUnreadCount: number;
        farmerUnreadCount: number;
    }>;
}

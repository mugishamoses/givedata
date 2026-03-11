import { MessagesService } from './messages.service';
import { JwtPayload } from '../../common/types/jwt-payload.type';
export declare class MessagesController {
    private messagesService;
    constructor(messagesService: MessagesService);
    findBySession(sessionId: string, cursor?: string, limit?: number): Promise<{
        items: ({
            sender: {
                id: string;
                name: string;
                avatarUrl: string | null;
            };
            priceProposal: {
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
            } | null;
        } & {
            id: string;
            createdAt: Date;
            sessionId: string;
            senderRole: import("../../../generated/prisma/enums").Role;
            type: import("../../../generated/prisma/enums").MessageType;
            text: string | null;
            voiceNoteUrl: string | null;
            voiceNoteDurationSecs: number | null;
            imageUrl: string | null;
            readByRecipient: boolean;
            senderId: string;
            priceProposalId: string | null;
        })[];
        nextCursor: string | undefined;
        hasMore: boolean;
    }>;
    markRead(sessionId: string, user: JwtPayload): Promise<void>;
}

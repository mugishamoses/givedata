import { PrismaService } from '../../prisma/prisma.service';
import { SendMessageDto } from './dto/send-message.dto';
import { Role, MessageType } from '@prisma-client';
export declare class MessagesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(sessionId: string, senderId: string, senderRole: Role, dto: SendMessageDto): Promise<{
        sender: {
            id: string;
            name: string;
            avatarUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        sessionId: string;
        senderRole: Role;
        type: MessageType;
        text: string | null;
        voiceNoteUrl: string | null;
        voiceNoteDurationSecs: number | null;
        imageUrl: string | null;
        readByRecipient: boolean;
        senderId: string;
        priceProposalId: string | null;
    }>;
    markRead(sessionId: string, userId: string, role: Role): Promise<void>;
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
                status: import("@prisma-client").ProposalStatus;
                expiresAt: Date;
                sessionId: string;
                proposedPrice: import("@prisma/client-runtime-utils").Decimal;
                proposedQuantity: number;
                note: string | null;
                proposedByUserId: string;
                proposedBy: Role;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            sessionId: string;
            senderRole: Role;
            type: MessageType;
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
    private buildPreview;
}

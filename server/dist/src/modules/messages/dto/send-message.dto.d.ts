import { MessageType } from '@prisma-client';
export declare class SendMessageDto {
    sessionId: string;
    type: MessageType;
    text?: string;
    voiceNoteUrl?: string;
    voiceNoteDurationSecs?: number;
    imageUrl?: string;
}

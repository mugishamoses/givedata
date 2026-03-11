import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { NegotiationsService } from '../modules/negotiations/negotiations.service';
import { MessagesService } from '../modules/messages/messages.service';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly jwtService;
    private readonly negotiationsService;
    private readonly messagesService;
    server: Server;
    constructor(jwtService: JwtService, negotiationsService: NegotiationsService, messagesService: MessagesService);
    handleConnection(socket: Socket): Promise<void>;
    handleDisconnect(socket: Socket): void;
    handleJoinSession(socket: Socket, data: {
        sessionId: string;
    }): Promise<void>;
    handleSendMessage(socket: Socket, data: {
        sessionId: string;
        type: string;
        text?: string;
        voiceNoteUrl?: string;
        voiceNoteDurationSecs?: number;
        imageUrl?: string;
    }): Promise<void>;
    handleMarkRead(socket: Socket, data: {
        sessionId: string;
    }): Promise<void>;
    handleTyping(socket: Socket, data: {
        sessionId: string;
        isTyping: boolean;
    }): void;
    emitToUser(userId: string, event: string, data: unknown): void;
    emitToSession(sessionId: string, event: string, data: unknown): void;
}

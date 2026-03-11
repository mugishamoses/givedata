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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const jwt_1 = require("@nestjs/jwt");
const negotiations_service_1 = require("../modules/negotiations/negotiations.service");
const messages_service_1 = require("../modules/messages/messages.service");
let ChatGateway = class ChatGateway {
    constructor(jwtService, negotiationsService, messagesService) {
        this.jwtService = jwtService;
        this.negotiationsService = negotiationsService;
        this.messagesService = messagesService;
    }
    async handleConnection(socket) {
        try {
            const token = socket.handshake.auth?.token;
            if (!token) {
                socket.disconnect();
                return;
            }
            const payload = this.jwtService.verify(token, {
                secret: process.env.JWT_ACCESS_SECRET,
            });
            socket.data.user = payload;
            await socket.join(`user:${payload.sub}`);
        }
        catch {
            socket.disconnect();
        }
    }
    handleDisconnect(socket) {
        socket.data.user = null;
    }
    async handleJoinSession(socket, data) {
        try {
            const user = socket.data.user;
            if (!user)
                return;
            await this.negotiationsService.verifyParticipant(data.sessionId, user.sub);
            await socket.join(`session:${data.sessionId}`);
            socket.emit('chat:session_joined', { sessionId: data.sessionId });
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            socket.emit('chat:error', { message });
        }
    }
    async handleSendMessage(socket, data) {
        try {
            const user = socket.data.user;
            if (!user)
                return;
            const message = await this.messagesService.create(data.sessionId, user.sub, user.role, {
                sessionId: data.sessionId,
                type: data.type,
                text: data.text,
                voiceNoteUrl: data.voiceNoteUrl,
                voiceNoteDurationSecs: data.voiceNoteDurationSecs,
                imageUrl: data.imageUrl,
            });
            this.server.to(`session:${data.sessionId}`).emit('chat:message', message);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            socket.emit('chat:error', { message });
        }
    }
    async handleMarkRead(socket, data) {
        try {
            const user = socket.data.user;
            if (!user)
                return;
            await this.messagesService.markRead(data.sessionId, user.sub, user.role);
            socket.emit('chat:message_read', { sessionId: data.sessionId });
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            socket.emit('chat:error', { message });
        }
    }
    handleTyping(socket, data) {
        const user = socket.data.user;
        if (!user)
            return;
        socket.to(`session:${data.sessionId}`).emit('user:typing', {
            userId: user.sub,
            sessionId: data.sessionId,
            isTyping: data.isTyping,
        });
    }
    emitToUser(userId, event, data) {
        this.server.to(`user:${userId}`).emit(event, data);
    }
    emitToSession(sessionId, event, data) {
        this.server.to(`session:${sessionId}`).emit(event, data);
    }
};
exports.ChatGateway = ChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('chat:join_session'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleJoinSession", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('chat:send_message'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleSendMessage", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('chat:mark_read'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleMarkRead", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('chat:typing'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], ChatGateway.prototype, "handleTyping", null);
exports.ChatGateway = ChatGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: process.env.FRONTEND_URL,
            credentials: true,
        },
    }),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        negotiations_service_1.NegotiationsService,
        messages_service_1.MessagesService])
], ChatGateway);
//# sourceMappingURL=chat.gateway.js.map
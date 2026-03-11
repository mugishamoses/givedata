"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTransition = validateTransition;
const common_1 = require("@nestjs/common");
const _prisma_client_1 = require("../../../generated/prisma/client");
const ALLOWED_TRANSITIONS = {
    [_prisma_client_1.NegotiationStatus.INITIATED]: [
        _prisma_client_1.NegotiationStatus.NEGOTIATING,
        _prisma_client_1.NegotiationStatus.BUYER_DECLINED,
    ],
    [_prisma_client_1.NegotiationStatus.NEGOTIATING]: [
        _prisma_client_1.NegotiationStatus.PRICE_PROPOSED,
        _prisma_client_1.NegotiationStatus.BUYER_DECLINED,
    ],
    [_prisma_client_1.NegotiationStatus.PRICE_PROPOSED]: [
        _prisma_client_1.NegotiationStatus.NEGOTIATING,
        _prisma_client_1.NegotiationStatus.BUYER_APPROVED,
        _prisma_client_1.NegotiationStatus.BUYER_DECLINED,
    ],
    [_prisma_client_1.NegotiationStatus.BUYER_APPROVED]: [_prisma_client_1.NegotiationStatus.CHECKED_OUT],
    [_prisma_client_1.NegotiationStatus.CHECKED_OUT]: [_prisma_client_1.NegotiationStatus.FULFILLED],
    [_prisma_client_1.NegotiationStatus.BUYER_DECLINED]: [],
    [_prisma_client_1.NegotiationStatus.FULFILLED]: [],
};
function validateTransition(current, next) {
    const allowed = ALLOWED_TRANSITIONS[current];
    if (!allowed.includes(next)) {
        throw new common_1.ConflictException(`Cannot transition from ${current} to ${next}. Allowed: ${allowed.join(', ') || 'none'}`);
    }
}
//# sourceMappingURL=negotiations.state-machine.js.map
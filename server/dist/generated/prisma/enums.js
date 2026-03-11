"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationType = exports.PaymentStatus = exports.PaymentMethod = exports.OrderStatus = exports.ProposalStatus = exports.MessageType = exports.NegotiationStatus = exports.ProductCategory = exports.ListingStatus = exports.Role = void 0;
exports.Role = {
    BUYER: 'BUYER',
    FARMER: 'FARMER',
    ADMIN: 'ADMIN'
};
exports.ListingStatus = {
    DRAFT: 'DRAFT',
    ACTIVE: 'ACTIVE',
    OUT_OF_STOCK: 'OUT_OF_STOCK',
    EXPIRED: 'EXPIRED'
};
exports.ProductCategory = {
    VEGETABLES: 'VEGETABLES',
    FRUITS: 'FRUITS',
    GRAINS: 'GRAINS',
    DAIRY: 'DAIRY',
    LIVESTOCK: 'LIVESTOCK',
    POULTRY: 'POULTRY',
    HERBS: 'HERBS',
    NUTS: 'NUTS',
    SEAFOOD: 'SEAFOOD',
    OTHER: 'OTHER'
};
exports.NegotiationStatus = {
    INITIATED: 'INITIATED',
    NEGOTIATING: 'NEGOTIATING',
    PRICE_PROPOSED: 'PRICE_PROPOSED',
    BUYER_APPROVED: 'BUYER_APPROVED',
    BUYER_DECLINED: 'BUYER_DECLINED',
    CHECKED_OUT: 'CHECKED_OUT',
    FULFILLED: 'FULFILLED'
};
exports.MessageType = {
    TEXT: 'TEXT',
    VOICE_NOTE: 'VOICE_NOTE',
    IMAGE: 'IMAGE',
    PRICE_PROPOSAL: 'PRICE_PROPOSAL',
    SYSTEM: 'SYSTEM'
};
exports.ProposalStatus = {
    PENDING: 'PENDING',
    ACCEPTED: 'ACCEPTED',
    DECLINED: 'DECLINED',
    COUNTERED: 'COUNTERED',
    EXPIRED: 'EXPIRED'
};
exports.OrderStatus = {
    PENDING: 'PENDING',
    CONFIRMED: 'CONFIRMED',
    DISPATCHED: 'DISPATCHED',
    DELIVERED: 'DELIVERED',
    CANCELLED: 'CANCELLED',
    REFUNDED: 'REFUNDED'
};
exports.PaymentMethod = {
    STRIPE: 'STRIPE',
    FLUTTERWAVE_MPESA: 'FLUTTERWAVE_MPESA',
    FLUTTERWAVE_MTN: 'FLUTTERWAVE_MTN',
    FLUTTERWAVE_ORANGE: 'FLUTTERWAVE_ORANGE'
};
exports.PaymentStatus = {
    PENDING: 'PENDING',
    PAID: 'PAID',
    FAILED: 'FAILED',
    REFUNDED: 'REFUNDED'
};
exports.NotificationType = {
    NEW_MESSAGE: 'NEW_MESSAGE',
    PRICE_PROPOSAL: 'PRICE_PROPOSAL',
    OFFER_ACCEPTED: 'OFFER_ACCEPTED',
    OFFER_DECLINED: 'OFFER_DECLINED',
    ORDER_CONFIRMED: 'ORDER_CONFIRMED',
    ORDER_DISPATCHED: 'ORDER_DISPATCHED',
    ORDER_DELIVERED: 'ORDER_DELIVERED',
    PAYMENT_RECEIVED: 'PAYMENT_RECEIVED',
    REVIEW_REQUEST: 'REVIEW_REQUEST',
    LISTING_EXPIRING: 'LISTING_EXPIRING',
    SYSTEM: 'SYSTEM'
};
//# sourceMappingURL=enums.js.map
export declare const Role: {
    readonly BUYER: "BUYER";
    readonly FARMER: "FARMER";
    readonly ADMIN: "ADMIN";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const ListingStatus: {
    readonly DRAFT: "DRAFT";
    readonly ACTIVE: "ACTIVE";
    readonly OUT_OF_STOCK: "OUT_OF_STOCK";
    readonly EXPIRED: "EXPIRED";
};
export type ListingStatus = (typeof ListingStatus)[keyof typeof ListingStatus];
export declare const ProductCategory: {
    readonly VEGETABLES: "VEGETABLES";
    readonly FRUITS: "FRUITS";
    readonly GRAINS: "GRAINS";
    readonly DAIRY: "DAIRY";
    readonly LIVESTOCK: "LIVESTOCK";
    readonly POULTRY: "POULTRY";
    readonly HERBS: "HERBS";
    readonly NUTS: "NUTS";
    readonly SEAFOOD: "SEAFOOD";
    readonly OTHER: "OTHER";
};
export type ProductCategory = (typeof ProductCategory)[keyof typeof ProductCategory];
export declare const NegotiationStatus: {
    readonly INITIATED: "INITIATED";
    readonly NEGOTIATING: "NEGOTIATING";
    readonly PRICE_PROPOSED: "PRICE_PROPOSED";
    readonly BUYER_APPROVED: "BUYER_APPROVED";
    readonly BUYER_DECLINED: "BUYER_DECLINED";
    readonly CHECKED_OUT: "CHECKED_OUT";
    readonly FULFILLED: "FULFILLED";
};
export type NegotiationStatus = (typeof NegotiationStatus)[keyof typeof NegotiationStatus];
export declare const MessageType: {
    readonly TEXT: "TEXT";
    readonly VOICE_NOTE: "VOICE_NOTE";
    readonly IMAGE: "IMAGE";
    readonly PRICE_PROPOSAL: "PRICE_PROPOSAL";
    readonly SYSTEM: "SYSTEM";
};
export type MessageType = (typeof MessageType)[keyof typeof MessageType];
export declare const ProposalStatus: {
    readonly PENDING: "PENDING";
    readonly ACCEPTED: "ACCEPTED";
    readonly DECLINED: "DECLINED";
    readonly COUNTERED: "COUNTERED";
    readonly EXPIRED: "EXPIRED";
};
export type ProposalStatus = (typeof ProposalStatus)[keyof typeof ProposalStatus];
export declare const OrderStatus: {
    readonly PENDING: "PENDING";
    readonly CONFIRMED: "CONFIRMED";
    readonly DISPATCHED: "DISPATCHED";
    readonly DELIVERED: "DELIVERED";
    readonly CANCELLED: "CANCELLED";
    readonly REFUNDED: "REFUNDED";
};
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export declare const PaymentMethod: {
    readonly STRIPE: "STRIPE";
    readonly FLUTTERWAVE_MPESA: "FLUTTERWAVE_MPESA";
    readonly FLUTTERWAVE_MTN: "FLUTTERWAVE_MTN";
    readonly FLUTTERWAVE_ORANGE: "FLUTTERWAVE_ORANGE";
};
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];
export declare const PaymentStatus: {
    readonly PENDING: "PENDING";
    readonly PAID: "PAID";
    readonly FAILED: "FAILED";
    readonly REFUNDED: "REFUNDED";
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export declare const NotificationType: {
    readonly NEW_MESSAGE: "NEW_MESSAGE";
    readonly PRICE_PROPOSAL: "PRICE_PROPOSAL";
    readonly OFFER_ACCEPTED: "OFFER_ACCEPTED";
    readonly OFFER_DECLINED: "OFFER_DECLINED";
    readonly ORDER_CONFIRMED: "ORDER_CONFIRMED";
    readonly ORDER_DISPATCHED: "ORDER_DISPATCHED";
    readonly ORDER_DELIVERED: "ORDER_DELIVERED";
    readonly PAYMENT_RECEIVED: "PAYMENT_RECEIVED";
    readonly REVIEW_REQUEST: "REVIEW_REQUEST";
    readonly LISTING_EXPIRING: "LISTING_EXPIRING";
    readonly SYSTEM: "SYSTEM";
};
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];

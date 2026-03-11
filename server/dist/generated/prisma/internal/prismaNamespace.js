"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.JsonNullValueFilter = exports.NullsOrder = exports.QueryMode = exports.NullableJsonNullValueInput = exports.JsonNullValueInput = exports.SortOrder = exports.DeviceTokenScalarFieldEnum = exports.PasswordResetScalarFieldEnum = exports.EmailVerificationScalarFieldEnum = exports.RefreshTokenScalarFieldEnum = exports.ReviewScalarFieldEnum = exports.NotificationScalarFieldEnum = exports.OrderScalarFieldEnum = exports.PriceProposalScalarFieldEnum = exports.ChatMessageScalarFieldEnum = exports.NegotiationSessionScalarFieldEnum = exports.ProductScalarFieldEnum = exports.AddressScalarFieldEnum = exports.BuyerProfileScalarFieldEnum = exports.FarmerProfileScalarFieldEnum = exports.UserScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.4.2",
    engine: "94a226be1cf2967af2541cca5529f0f7ba866919"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    User: 'User',
    FarmerProfile: 'FarmerProfile',
    BuyerProfile: 'BuyerProfile',
    Address: 'Address',
    Product: 'Product',
    NegotiationSession: 'NegotiationSession',
    ChatMessage: 'ChatMessage',
    PriceProposal: 'PriceProposal',
    Order: 'Order',
    Notification: 'Notification',
    Review: 'Review',
    RefreshToken: 'RefreshToken',
    EmailVerification: 'EmailVerification',
    PasswordReset: 'PasswordReset',
    DeviceToken: 'DeviceToken'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    passwordHash: 'passwordHash',
    googleId: 'googleId',
    role: 'role',
    name: 'name',
    phoneNumber: 'phoneNumber',
    avatarUrl: 'avatarUrl',
    isVerified: 'isVerified',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.FarmerProfileScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    bio: 'bio',
    farmName: 'farmName',
    farmLocation: 'farmLocation',
    latitude: 'latitude',
    longitude: 'longitude',
    crops: 'crops',
    tags: 'tags',
    verificationStatus: 'verificationStatus',
    rating: 'rating',
    reviewCount: 'reviewCount',
    completedOrderCount: 'completedOrderCount',
    profileComplete: 'profileComplete',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.BuyerProfileScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    preferences: 'preferences',
    location: 'location',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AddressScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    label: 'label',
    street: 'street',
    city: 'city',
    state: 'state',
    country: 'country',
    postalCode: 'postalCode',
    isDefault: 'isDefault',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ProductScalarFieldEnum = {
    id: 'id',
    farmerId: 'farmerId',
    name: 'name',
    description: 'description',
    category: 'category',
    pricePerUnit: 'pricePerUnit',
    unit: 'unit',
    quantityAvailable: 'quantityAvailable',
    minimumOrder: 'minimumOrder',
    images: 'images',
    tags: 'tags',
    status: 'status',
    expiresAt: 'expiresAt',
    viewCount: 'viewCount',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.NegotiationSessionScalarFieldEnum = {
    id: 'id',
    buyerId: 'buyerId',
    farmerId: 'farmerId',
    productId: 'productId',
    status: 'status',
    agreedPrice: 'agreedPrice',
    agreedQuantity: 'agreedQuantity',
    lastMessageAt: 'lastMessageAt',
    lastMessagePreview: 'lastMessagePreview',
    buyerUnreadCount: 'buyerUnreadCount',
    farmerUnreadCount: 'farmerUnreadCount',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ChatMessageScalarFieldEnum = {
    id: 'id',
    sessionId: 'sessionId',
    senderId: 'senderId',
    senderRole: 'senderRole',
    type: 'type',
    text: 'text',
    voiceNoteUrl: 'voiceNoteUrl',
    voiceNoteDurationSecs: 'voiceNoteDurationSecs',
    imageUrl: 'imageUrl',
    priceProposalId: 'priceProposalId',
    readByRecipient: 'readByRecipient',
    createdAt: 'createdAt'
};
exports.PriceProposalScalarFieldEnum = {
    id: 'id',
    sessionId: 'sessionId',
    proposedByUserId: 'proposedByUserId',
    proposedBy: 'proposedBy',
    proposedPrice: 'proposedPrice',
    proposedQuantity: 'proposedQuantity',
    note: 'note',
    status: 'status',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.OrderScalarFieldEnum = {
    id: 'id',
    orderNumber: 'orderNumber',
    sessionId: 'sessionId',
    buyerId: 'buyerId',
    farmerId: 'farmerId',
    addressId: 'addressId',
    deliveryAddressSnapshot: 'deliveryAddressSnapshot',
    quantity: 'quantity',
    pricePerUnit: 'pricePerUnit',
    subtotal: 'subtotal',
    platformFee: 'platformFee',
    totalAmount: 'totalAmount',
    status: 'status',
    paymentMethod: 'paymentMethod',
    paymentStatus: 'paymentStatus',
    stripePaymentIntentId: 'stripePaymentIntentId',
    flutterwaveTxRef: 'flutterwaveTxRef',
    deliveryDate: 'deliveryDate',
    placedAt: 'placedAt',
    confirmedAt: 'confirmedAt',
    dispatchedAt: 'dispatchedAt',
    deliveredAt: 'deliveredAt',
    cancelledAt: 'cancelledAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.NotificationScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    type: 'type',
    title: 'title',
    body: 'body',
    data: 'data',
    isRead: 'isRead',
    createdAt: 'createdAt'
};
exports.ReviewScalarFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    reviewerId: 'reviewerId',
    farmerId: 'farmerId',
    rating: 'rating',
    comment: 'comment',
    createdAt: 'createdAt'
};
exports.RefreshTokenScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    expiresAt: 'expiresAt',
    revokedAt: 'revokedAt',
    createdAt: 'createdAt'
};
exports.EmailVerificationScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    token: 'token',
    expiresAt: 'expiresAt',
    usedAt: 'usedAt',
    createdAt: 'createdAt'
};
exports.PasswordResetScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    expiresAt: 'expiresAt',
    usedAt: 'usedAt',
    createdAt: 'createdAt'
};
exports.DeviceTokenScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    token: 'token',
    platform: 'platform',
    createdAt: 'createdAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.JsonNullValueInput = {
    JsonNull: exports.JsonNull
};
exports.NullableJsonNullValueInput = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const throttler_1 = require("@nestjs/throttler");
const bullmq_1 = require("@nestjs/bullmq");
const core_1 = require("@nestjs/core");
const configuration_1 = __importDefault(require("./config/configuration"));
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const farmer_profiles_module_1 = require("./modules/farmer-profiles/farmer-profiles.module");
const addresses_module_1 = require("./modules/addresses/addresses.module");
const uploads_module_1 = require("./modules/uploads/uploads.module");
const products_module_1 = require("./modules/products/products.module");
const negotiations_module_1 = require("./modules/negotiations/negotiations.module");
const messages_module_1 = require("./modules/messages/messages.module");
const price_proposals_module_1 = require("./modules/price-proposals/price-proposals.module");
const gateways_module_1 = require("./gateways/gateways.module");
const orders_module_1 = require("./modules/orders/orders.module");
const payments_module_1 = require("./modules/payments/payments.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const email_module_1 = require("./modules/email/email.module");
const jobs_module_1 = require("./modules/jobs/jobs.module");
const reviews_module_1 = require("./modules/reviews/reviews.module");
const dashboard_module_1 = require("./modules/dashboard/dashboard.module");
const jwt_auth_guard_1 = require("./common/guards/jwt-auth.guard");
const roles_guard_1 = require("./common/guards/roles.guard");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [configuration_1.default],
                expandVariables: true,
            }),
            throttler_1.ThrottlerModule.forRoot([
                { name: 'global', ttl: 60_000, limit: 100 },
                { name: 'auth', ttl: 60_000, limit: 10 },
            ]),
            bullmq_1.BullModule.forRoot({
                connection: {
                    url: process.env.REDIS_URL || 'redis://localhost:6379',
                },
            }),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            farmer_profiles_module_1.FarmerProfilesModule,
            addresses_module_1.AddressesModule,
            uploads_module_1.UploadsModule,
            products_module_1.ProductsModule,
            negotiations_module_1.NegotiationsModule,
            messages_module_1.MessagesModule,
            price_proposals_module_1.PriceProposalsModule,
            gateways_module_1.GatewaysModule,
            orders_module_1.OrdersModule,
            payments_module_1.PaymentsModule,
            notifications_module_1.NotificationsModule,
            email_module_1.EmailModule,
            jobs_module_1.JobsModule,
            reviews_module_1.ReviewsModule,
            dashboard_module_1.DashboardModule,
        ],
        providers: [
            { provide: core_1.APP_GUARD, useClass: jwt_auth_guard_1.JwtAuthGuard },
            { provide: core_1.APP_GUARD, useClass: roles_guard_1.RolesGuard },
            { provide: core_1.APP_GUARD, useClass: throttler_1.ThrottlerGuard },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
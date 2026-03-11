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
exports.PriceProposalsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const price_proposals_service_1 = require("./price-proposals.service");
const create_price_proposal_dto_1 = require("./dto/create-price-proposal.dto");
const respond_proposal_dto_1 = require("./dto/respond-proposal.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
let PriceProposalsController = class PriceProposalsController {
    constructor(proposalsService) {
        this.proposalsService = proposalsService;
    }
    findBySession(sessionId) {
        return this.proposalsService.findBySession(sessionId);
    }
    create(sessionId, user, dto) {
        return this.proposalsService.create(sessionId, user.sub, user.role, dto);
    }
    respond(sessionId, proposalId, user, dto) {
        return this.proposalsService.respond(sessionId, proposalId, user.sub, user.role, dto);
    }
};
exports.PriceProposalsController = PriceProposalsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all proposals for a session' }),
    __param(0, (0, common_1.Param)('sessionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PriceProposalsController.prototype, "findBySession", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Send a price proposal' }),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, create_price_proposal_dto_1.CreatePriceProposalDto]),
    __metadata("design:returntype", void 0)
], PriceProposalsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':proposalId/respond'),
    (0, swagger_1.ApiOperation)({ summary: 'Accept or decline a price proposal' }),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, common_1.Param)('proposalId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, respond_proposal_dto_1.RespondProposalDto]),
    __metadata("design:returntype", void 0)
], PriceProposalsController.prototype, "respond", null);
exports.PriceProposalsController = PriceProposalsController = __decorate([
    (0, swagger_1.ApiTags)('price-proposals'),
    (0, swagger_1.ApiBearerAuth)('JWT'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('negotiations/:sessionId/proposals'),
    __metadata("design:paramtypes", [price_proposals_service_1.PriceProposalsService])
], PriceProposalsController);
//# sourceMappingURL=price-proposals.controller.js.map
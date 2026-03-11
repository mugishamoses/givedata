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
exports.FarmerProfilesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const farmer_profiles_service_1 = require("./farmer-profiles.service");
const update_farmer_profile_dto_1 = require("./dto/update-farmer-profile.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const public_decorator_1 = require("../../common/decorators/public.decorator");
const _prisma_client_1 = require("../../../generated/prisma/client");
let FarmerProfilesController = class FarmerProfilesController {
    constructor(farmerProfilesService) {
        this.farmerProfilesService = farmerProfilesService;
    }
    getFeatured() {
        return this.farmerProfilesService.getFeatured();
    }
    getProfile(id) {
        return this.farmerProfilesService.findPublicProfile(id);
    }
    updateProfile(user, dto) {
        return this.farmerProfilesService.update(user.sub, dto);
    }
};
exports.FarmerProfilesController = FarmerProfilesController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('featured'),
    (0, swagger_1.ApiOperation)({ summary: 'Get featured farmers' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FarmerProfilesController.prototype, "getFeatured", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get public farmer profile' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FarmerProfilesController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Patch)('profile'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(_prisma_client_1.Role.FARMER),
    (0, swagger_1.ApiBearerAuth)('JWT'),
    (0, swagger_1.ApiOperation)({ summary: 'Update own farmer profile' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, update_farmer_profile_dto_1.UpdateFarmerProfileDto]),
    __metadata("design:returntype", void 0)
], FarmerProfilesController.prototype, "updateProfile", null);
exports.FarmerProfilesController = FarmerProfilesController = __decorate([
    (0, swagger_1.ApiTags)('farmers'),
    (0, common_1.Controller)('farmers'),
    __metadata("design:paramtypes", [farmer_profiles_service_1.FarmerProfilesService])
], FarmerProfilesController);
//# sourceMappingURL=farmer-profiles.controller.js.map
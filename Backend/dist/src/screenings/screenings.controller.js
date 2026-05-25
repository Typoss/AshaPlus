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
exports.ScreeningsController = void 0;
const common_1 = require("@nestjs/common");
const screenings_service_1 = require("./screenings.service");
const create_screening_dto_1 = require("./dto/create-screening.dto");
const update_screening_status_dto_1 = require("./dto/update-screening-status.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
let ScreeningsController = class ScreeningsController {
    screeningsService;
    constructor(screeningsService) {
        this.screeningsService = screeningsService;
    }
    async findAll(currentUser, riskLevel, status, village, search) {
        return this.screeningsService.findAll(currentUser, { riskLevel, status, village, search });
    }
    async findOne(id, currentUser) {
        return this.screeningsService.findOne(id, currentUser);
    }
    async create(createScreeningDto) {
        return this.screeningsService.create(createScreeningDto);
    }
    async updateStatus(id, updateScreeningStatusDto, currentUser) {
        return this.screeningsService.update(id, updateScreeningStatusDto, currentUser);
    }
    async update(id, updateDto, currentUser) {
        return this.screeningsService.update(id, updateDto, currentUser);
    }
};
exports.ScreeningsController = ScreeningsController;
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)('ADMIN', 'DOCTOR'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('riskLevel')),
    __param(2, (0, common_1.Query)('status')),
    __param(3, (0, common_1.Query)('village')),
    __param(4, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ScreeningsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)('ADMIN', 'DOCTOR', 'ASHA'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ScreeningsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)('ADMIN', 'DOCTOR', 'ASHA'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_screening_dto_1.CreateScreeningDto]),
    __metadata("design:returntype", Promise)
], ScreeningsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, roles_decorator_1.Roles)('DOCTOR'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_screening_status_dto_1.UpdateScreeningStatusDto, Object]),
    __metadata("design:returntype", Promise)
], ScreeningsController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('DOCTOR'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], ScreeningsController.prototype, "update", null);
exports.ScreeningsController = ScreeningsController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('screenings'),
    __metadata("design:paramtypes", [screenings_service_1.ScreeningsService])
], ScreeningsController);
//# sourceMappingURL=screenings.controller.js.map
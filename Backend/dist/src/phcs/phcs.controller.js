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
exports.PhcsController = void 0;
const common_1 = require("@nestjs/common");
const phcs_service_1 = require("./phcs.service");
const create_phc_dto_1 = require("./dto/create-phc.dto");
const update_phc_dto_1 = require("./dto/update-phc.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
let PhcsController = class PhcsController {
    phcsService;
    constructor(phcsService) {
        this.phcsService = phcsService;
    }
    async findAll() {
        return this.phcsService.findAll();
    }
    async create(createPhcDto) {
        return this.phcsService.create(createPhcDto);
    }
    async findOne(id) {
        return this.phcsService.findOne(id);
    }
    async update(id, updatePhcDto) {
        return this.phcsService.update(id, updatePhcDto);
    }
};
exports.PhcsController = PhcsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PhcsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_phc_dto_1.CreatePhcDto]),
    __metadata("design:returntype", Promise)
], PhcsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PhcsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_phc_dto_1.UpdatePhcDto]),
    __metadata("design:returntype", Promise)
], PhcsController.prototype, "update", null);
exports.PhcsController = PhcsController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Controller)('phcs'),
    __metadata("design:paramtypes", [phcs_service_1.PhcsService])
], PhcsController);
//# sourceMappingURL=phcs.controller.js.map
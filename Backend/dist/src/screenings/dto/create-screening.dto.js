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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateScreeningDto = void 0;
const class_validator_1 = require("class-validator");
class CreateScreeningDto {
    patientId;
    ashaId;
    phcId;
    bpSystolic;
    bpDiastolic;
    sugar;
    familyHistory;
    lowActivity;
    tobaccoUse;
    symptoms;
    riskLevel;
    riskReasons;
    consentGiven;
}
exports.CreateScreeningDto = CreateScreeningDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Patient ID is required' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateScreeningDto.prototype, "patientId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'ASHA ID is required' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateScreeningDto.prototype, "ashaId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'PHC ID is required' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateScreeningDto.prototype, "phcId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'BP Systolic is required' }),
    (0, class_validator_1.IsInt)({ message: 'BP Systolic must be an integer' }),
    (0, class_validator_1.Min)(70, { message: 'BP Systolic must be between 70 and 250' }),
    (0, class_validator_1.Max)(250, { message: 'BP Systolic must be between 70 and 250' }),
    __metadata("design:type", Number)
], CreateScreeningDto.prototype, "bpSystolic", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'BP Diastolic is required' }),
    (0, class_validator_1.IsInt)({ message: 'BP Diastolic must be an integer' }),
    (0, class_validator_1.Min)(40, { message: 'BP Diastolic must be between 40 and 160' }),
    (0, class_validator_1.Max)(160, { message: 'BP Diastolic must be between 40 and 160' }),
    __metadata("design:type", Number)
], CreateScreeningDto.prototype, "bpDiastolic", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Sugar level is required' }),
    (0, class_validator_1.IsInt)({ message: 'Sugar must be an integer' }),
    (0, class_validator_1.Min)(50, { message: 'Sugar must be between 50 and 600' }),
    (0, class_validator_1.Max)(600, { message: 'Sugar must be between 50 and 600' }),
    __metadata("design:type", Number)
], CreateScreeningDto.prototype, "sugar", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateScreeningDto.prototype, "familyHistory", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateScreeningDto.prototype, "lowActivity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateScreeningDto.prototype, "tobaccoUse", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateScreeningDto.prototype, "symptoms", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Risk level is required' }),
    (0, class_validator_1.IsIn)(['RED', 'YELLOW', 'GREEN'], { message: 'Risk level must be RED, YELLOW, or GREEN' }),
    __metadata("design:type", String)
], CreateScreeningDto.prototype, "riskLevel", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Risk reasons are required' }),
    (0, class_validator_1.IsArray)({ message: 'Risk reasons must be an array of strings' }),
    __metadata("design:type", Array)
], CreateScreeningDto.prototype, "riskReasons", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateScreeningDto.prototype, "consentGiven", void 0);
//# sourceMappingURL=create-screening.dto.js.map
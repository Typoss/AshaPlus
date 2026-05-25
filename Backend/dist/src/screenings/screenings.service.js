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
exports.ScreeningsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ScreeningsService = class ScreeningsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    formatScreening(s) {
        let parsedReasons = [];
        try {
            parsedReasons = typeof s.riskReasons === 'string' ? JSON.parse(s.riskReasons) : s.riskReasons;
            if (!Array.isArray(parsedReasons)) {
                parsedReasons = [];
            }
        }
        catch (e) {
            parsedReasons = [];
        }
        return {
            id: s.id,
            patient: {
                id: s.patient.id,
                name: s.patient.name,
                age: s.patient.age,
                gender: s.patient.gender,
                phone: s.patient.phone,
                village: s.patient.village,
                houseNumber: s.patient.houseNumber,
            },
            asha: {
                id: s.asha.id,
                name: s.asha.name,
            },
            phc: {
                id: s.phc.id,
                name: s.phc.name,
            },
            bpSystolic: s.bpSystolic,
            bpDiastolic: s.bpDiastolic,
            sugar: s.sugar,
            familyHistory: s.familyHistory,
            lowActivity: s.lowActivity,
            tobaccoUse: s.tobaccoUse,
            symptoms: s.symptoms,
            riskLevel: s.riskLevel,
            riskReasons: parsedReasons,
            consentGiven: s.consentGiven,
            status: s.status,
            createdAt: s.createdAt,
            updatedAt: s.updatedAt,
            doctorNotes: s.doctorNotes,
            diagnosis: s.diagnosis,
            prescription: s.prescription,
            resolvedAt: s.resolvedAt,
            resolvedBy: s.resolvedBy,
        };
    }
    async findAll(currentUser, filters) {
        const where = {};
        if (currentUser.role === 'DOCTOR') {
            if (!currentUser.phcId) {
                return [];
            }
            where.phcId = currentUser.phcId;
        }
        else if (currentUser.role === 'ASHA') {
            where.ashaId = currentUser.id;
        }
        if (filters.riskLevel) {
            where.riskLevel = filters.riskLevel;
        }
        if (filters.status) {
            where.status = filters.status;
        }
        if (filters.village) {
            where.patient = {
                village: filters.village,
            };
        }
        if (filters.search) {
            if (where.patient) {
                where.patient.name = { contains: filters.search };
            }
            else {
                where.patient = {
                    name: { contains: filters.search },
                };
            }
        }
        const screenings = await this.prisma.screening.findMany({
            where,
            include: {
                patient: true,
                asha: true,
                phc: true,
            },
            orderBy: { createdAt: 'desc' },
        });
        return screenings.map(s => this.formatScreening(s));
    }
    async findOne(id, currentUser) {
        const screening = await this.prisma.screening.findUnique({
            where: { id },
            include: {
                patient: true,
                asha: true,
                phc: true,
            },
        });
        if (!screening) {
            throw new common_1.NotFoundException('Screening record not found');
        }
        if (currentUser.role === 'DOCTOR' && screening.phcId !== currentUser.phcId) {
            throw new common_1.ForbiddenException('You do not have access to screenings outside your PHC center');
        }
        if (currentUser.role === 'ASHA' && screening.ashaId !== currentUser.id) {
            throw new common_1.ForbiddenException('You do not have access to this screening record');
        }
        return this.formatScreening(screening);
    }
    async create(createScreeningDto) {
        const { patientId, ashaId, phcId, bpSystolic, bpDiastolic, sugar, familyHistory, lowActivity, tobaccoUse, symptoms, riskLevel, riskReasons, consentGiven, } = createScreeningDto;
        const patientExists = await this.prisma.patient.findUnique({ where: { id: patientId } });
        if (!patientExists) {
            throw new common_1.NotFoundException('Patient not found');
        }
        const ashaExists = await this.prisma.user.findUnique({ where: { id: ashaId, role: 'ASHA' } });
        if (!ashaExists) {
            throw new common_1.NotFoundException('ASHA worker not found');
        }
        const phcExists = await this.prisma.pHC.findUnique({ where: { id: phcId } });
        if (!phcExists) {
            throw new common_1.NotFoundException('PHC not found');
        }
        const screening = await this.prisma.screening.create({
            data: {
                patientId,
                ashaId,
                phcId,
                bpSystolic,
                bpDiastolic,
                sugar,
                familyHistory: familyHistory || false,
                lowActivity: lowActivity || false,
                tobaccoUse: tobaccoUse || false,
                symptoms: symptoms || null,
                riskLevel,
                riskReasons: JSON.stringify(riskReasons),
                consentGiven: consentGiven !== undefined ? consentGiven : true,
                status: 'NEW',
            },
            include: {
                patient: true,
                asha: true,
                phc: true,
            },
        });
        return this.formatScreening(screening);
    }
    async update(id, updateDto, currentUser) {
        const screening = await this.prisma.screening.findUnique({
            where: { id },
        });
        if (!screening) {
            throw new common_1.NotFoundException('Screening record not found');
        }
        if (currentUser.role === 'DOCTOR' && screening.phcId !== currentUser.phcId) {
            throw new common_1.ForbiddenException('You do not have permission to modify screenings outside your PHC center');
        }
        const data = {};
        if (updateDto.status !== undefined) {
            data.status = updateDto.status;
            if (updateDto.status === 'RESOLVED') {
                data.resolvedAt = new Date();
                data.resolvedBy = currentUser.name;
            }
        }
        if (updateDto.doctorNotes !== undefined) {
            data.doctorNotes = updateDto.doctorNotes;
        }
        if (updateDto.diagnosis !== undefined) {
            data.diagnosis = updateDto.diagnosis;
        }
        if (updateDto.prescription !== undefined) {
            data.prescription = updateDto.prescription;
        }
        const updated = await this.prisma.screening.update({
            where: { id },
            data,
            include: {
                patient: true,
                asha: true,
                phc: true,
            },
        });
        return this.formatScreening(updated);
    }
};
exports.ScreeningsService = ScreeningsService;
exports.ScreeningsService = ScreeningsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ScreeningsService);
//# sourceMappingURL=screenings.service.js.map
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
exports.FollowupsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let FollowupsService = class FollowupsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(currentUser) {
        const where = {};
        if (currentUser.role === 'DOCTOR') {
            where.doctorId = currentUser.id;
        }
        else if (currentUser.role === 'ASHA') {
            where.assignedToAshaId = currentUser.id;
        }
        return this.prisma.followUp.findMany({
            where,
            include: {
                patient: {
                    select: {
                        id: true,
                        name: true,
                        age: true,
                        gender: true,
                        phone: true,
                        village: true,
                    },
                },
                doctor: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                assignedToAsha: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                screening: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async create(screeningId, createFollowupDto, currentUser) {
        if (currentUser.role !== 'DOCTOR') {
            throw new common_1.ForbiddenException('Only doctors can create follow-ups');
        }
        const screening = await this.prisma.screening.findUnique({
            where: { id: screeningId },
        });
        if (!screening) {
            throw new common_1.NotFoundException('Screening record not found');
        }
        if (screening.phcId !== currentUser.phcId) {
            throw new common_1.ForbiddenException('You cannot create a follow-up for a patient from another PHC center');
        }
        const asha = await this.prisma.user.findUnique({
            where: { id: createFollowupDto.assignedToAshaId, role: 'ASHA' },
        });
        if (!asha) {
            throw new common_1.NotFoundException('Assigned ASHA worker not found');
        }
        const followup = await this.prisma.followUp.create({
            data: {
                screeningId: screening.id,
                patientId: screening.patientId,
                assignedToAshaId: createFollowupDto.assignedToAshaId,
                doctorId: currentUser.id,
                note: createFollowupDto.note,
                status: 'PENDING',
            },
            include: {
                patient: true,
                doctor: true,
                assignedToAsha: true,
                screening: true,
            },
        });
        await this.prisma.screening.update({
            where: { id: screening.id },
            data: { status: 'FOLLOW_UP' },
        });
        return followup;
    }
    async updateStatus(id, updateFollowupStatusDto, currentUser) {
        const followup = await this.prisma.followUp.findUnique({
            where: { id },
        });
        if (!followup) {
            throw new common_1.NotFoundException('Follow-up record not found');
        }
        if (currentUser.role === 'ASHA' && followup.assignedToAshaId !== currentUser.id) {
            throw new common_1.ForbiddenException('You do not have permission to modify this follow-up');
        }
        if (currentUser.role === 'DOCTOR') {
            throw new common_1.ForbiddenException('Doctors cannot modify follow-up statuses');
        }
        return this.prisma.followUp.update({
            where: { id },
            data: { status: updateFollowupStatusDto.status },
            include: {
                patient: true,
                doctor: true,
                assignedToAsha: true,
            },
        });
    }
};
exports.FollowupsService = FollowupsService;
exports.FollowupsService = FollowupsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FollowupsService);
//# sourceMappingURL=followups.service.js.map
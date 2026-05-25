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
exports.StatsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let StatsService = class StatsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDoctorStats(currentUser) {
        if (currentUser.role !== 'DOCTOR') {
            throw new common_1.ForbiddenException('Only doctors can access doctor stats');
        }
        if (!currentUser.phcId) {
            return {
                totalScreened: 0,
                highRisk: 0,
                mediumRisk: 0,
                lowRisk: 0,
                pendingFollowups: 0,
                resolvedCases: 0,
            };
        }
        const [totalScreened, highRisk, mediumRisk, lowRisk, pendingFollowups, resolvedCases] = await Promise.all([
            this.prisma.screening.count({ where: { phcId: currentUser.phcId } }),
            this.prisma.screening.count({ where: { phcId: currentUser.phcId, riskLevel: 'RED' } }),
            this.prisma.screening.count({ where: { phcId: currentUser.phcId, riskLevel: 'YELLOW' } }),
            this.prisma.screening.count({ where: { phcId: currentUser.phcId, riskLevel: 'GREEN' } }),
            this.prisma.screening.count({ where: { phcId: currentUser.phcId, status: 'FOLLOW_UP' } }),
            this.prisma.screening.count({ where: { phcId: currentUser.phcId, status: 'RESOLVED' } }),
        ]);
        return {
            totalScreened,
            highRisk,
            mediumRisk,
            lowRisk,
            pendingFollowups,
            resolvedCases,
        };
    }
    async getAdminStats() {
        const [totalUsers, ashaWorkers, doctors, admins, totalPHCs, totalScreenings] = await Promise.all([
            this.prisma.user.count(),
            this.prisma.user.count({ where: { role: 'ASHA' } }),
            this.prisma.user.count({ where: { role: 'DOCTOR' } }),
            this.prisma.user.count({ where: { role: 'ADMIN' } }),
            this.prisma.pHC.count(),
            this.prisma.screening.count(),
        ]);
        return {
            totalUsers,
            ashaWorkers,
            doctors,
            admins,
            totalPHCs,
            totalScreenings,
        };
    }
    async getSystemStats() {
        const [activeUsers, criticalPatients] = await Promise.all([
            this.prisma.user.count({ where: { active: true } }),
            this.prisma.screening.count({ where: { riskLevel: 'RED', status: { not: 'RESOLVED' } } }),
        ]);
        return {
            activeUsers,
            pendingUploads: 0,
            criticalPatients,
            systemStatus: 'ONLINE',
            apiStatus: 'HEALTHY',
        };
    }
};
exports.StatsService = StatsService;
exports.StatsService = StatsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StatsService);
//# sourceMappingURL=stats.service.js.map
import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  async getDoctorStats(currentUser: { id: string; role: string; phcId?: string }) {
    if (currentUser.role !== 'DOCTOR') {
      throw new ForbiddenException('Only doctors can access doctor stats');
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
      pendingUploads: 0, // stable static default for community sync queue
      criticalPatients,
      systemStatus: 'ONLINE',
      apiStatus: 'HEALTHY',
    };
  }
}

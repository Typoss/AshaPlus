import { PrismaService } from '../prisma/prisma.service';
export declare class StatsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getDoctorStats(currentUser: {
        id: string;
        role: string;
        phcId?: string;
    }): Promise<{
        totalScreened: number;
        highRisk: number;
        mediumRisk: number;
        lowRisk: number;
        pendingFollowups: number;
        resolvedCases: number;
    }>;
    getAdminStats(): Promise<{
        totalUsers: number;
        ashaWorkers: number;
        doctors: number;
        admins: number;
        totalPHCs: number;
        totalScreenings: number;
    }>;
    getSystemStats(): Promise<{
        activeUsers: number;
        pendingUploads: number;
        criticalPatients: number;
        systemStatus: string;
        apiStatus: string;
    }>;
}

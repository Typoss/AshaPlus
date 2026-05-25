import { StatsService } from './stats.service';
export declare class StatsController {
    private readonly statsService;
    constructor(statsService: StatsService);
    getDoctorStats(currentUser: any): Promise<{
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

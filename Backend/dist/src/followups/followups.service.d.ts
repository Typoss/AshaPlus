import { PrismaService } from '../prisma/prisma.service';
import { CreateFollowupDto } from './dto/create-followup.dto';
import { UpdateFollowupStatusDto } from './dto/update-followup-status.dto';
export declare class FollowupsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(currentUser: {
        role: string;
        id: string;
    }): Promise<({
        patient: {
            id: string;
            name: string;
            village: string;
            age: number;
            gender: string;
            phone: string;
        };
        screening: {
            id: string;
            patientId: string;
            ashaId: string;
            phcId: string;
            bpSystolic: number;
            bpDiastolic: number;
            sugar: number;
            familyHistory: boolean;
            lowActivity: boolean;
            tobaccoUse: boolean;
            symptoms: string | null;
            riskLevel: string;
            riskReasons: string;
            consentGiven: boolean;
            status: string;
            doctorNotes: string | null;
            diagnosis: string | null;
            prescription: string | null;
            resolvedAt: Date | null;
            resolvedBy: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
        assignedToAsha: {
            id: string;
            name: string;
        };
        doctor: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        screeningId: string;
        patientId: string;
        assignedToAshaId: string;
        doctorId: string;
        note: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    create(screeningId: string, createFollowupDto: CreateFollowupDto, currentUser: {
        id: string;
        role: string;
        phcId?: string;
    }): Promise<{
        patient: {
            id: string;
            name: string;
            age: number;
            gender: string;
            phone: string;
            village: string;
            houseNumber: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
        screening: {
            id: string;
            patientId: string;
            ashaId: string;
            phcId: string;
            bpSystolic: number;
            bpDiastolic: number;
            sugar: number;
            familyHistory: boolean;
            lowActivity: boolean;
            tobaccoUse: boolean;
            symptoms: string | null;
            riskLevel: string;
            riskReasons: string;
            consentGiven: boolean;
            status: string;
            doctorNotes: string | null;
            diagnosis: string | null;
            prescription: string | null;
            resolvedAt: Date | null;
            resolvedBy: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
        assignedToAsha: {
            id: string;
            name: string;
            email: string;
            passwordHash: string;
            role: string;
            village: string | null;
            active: boolean;
            phcId: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
        doctor: {
            id: string;
            name: string;
            email: string;
            passwordHash: string;
            role: string;
            village: string | null;
            active: boolean;
            phcId: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        screeningId: string;
        patientId: string;
        assignedToAshaId: string;
        doctorId: string;
        note: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateStatus(id: string, updateFollowupStatusDto: UpdateFollowupStatusDto, currentUser: {
        role: string;
        id: string;
    }): Promise<{
        patient: {
            id: string;
            name: string;
            age: number;
            gender: string;
            phone: string;
            village: string;
            houseNumber: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
        assignedToAsha: {
            id: string;
            name: string;
            email: string;
            passwordHash: string;
            role: string;
            village: string | null;
            active: boolean;
            phcId: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
        doctor: {
            id: string;
            name: string;
            email: string;
            passwordHash: string;
            role: string;
            village: string | null;
            active: boolean;
            phcId: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        screeningId: string;
        patientId: string;
        assignedToAshaId: string;
        doctorId: string;
        note: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}

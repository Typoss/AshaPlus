import { PrismaService } from '../prisma/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
export declare class PatientsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(currentUser: {
        role: string;
        phcId?: string;
    }): Promise<{
        id: string;
        name: string;
        age: number;
        gender: string;
        phone: string;
        village: string;
        houseNumber: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string, currentUser: {
        role: string;
        phcId?: string;
    }): Promise<{
        screenings: {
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
        }[];
    } & {
        id: string;
        name: string;
        age: number;
        gender: string;
        phone: string;
        village: string;
        houseNumber: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(createPatientDto: CreatePatientDto): Promise<{
        id: string;
        name: string;
        age: number;
        gender: string;
        phone: string;
        village: string;
        houseNumber: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, updatePatientDto: UpdatePatientDto, currentUser: {
        role: string;
        phcId?: string;
    }): Promise<{
        id: string;
        name: string;
        age: number;
        gender: string;
        phone: string;
        village: string;
        houseNumber: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}

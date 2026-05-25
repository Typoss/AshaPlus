import { PrismaService } from '../prisma/prisma.service';
import { CreateScreeningDto } from './dto/create-screening.dto';
export declare class ScreeningsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private formatScreening;
    findAll(currentUser: {
        role: string;
        phcId?: string;
        id: string;
    }, filters: {
        riskLevel?: string;
        status?: string;
        village?: string;
        search?: string;
    }): Promise<{
        id: any;
        patient: {
            id: any;
            name: any;
            age: any;
            gender: any;
            phone: any;
            village: any;
            houseNumber: any;
        };
        asha: {
            id: any;
            name: any;
        };
        phc: {
            id: any;
            name: any;
        };
        bpSystolic: any;
        bpDiastolic: any;
        sugar: any;
        familyHistory: any;
        lowActivity: any;
        tobaccoUse: any;
        symptoms: any;
        riskLevel: any;
        riskReasons: any[];
        consentGiven: any;
        status: any;
        createdAt: any;
        updatedAt: any;
        doctorNotes: any;
        diagnosis: any;
        prescription: any;
        resolvedAt: any;
        resolvedBy: any;
    }[]>;
    findOne(id: string, currentUser: {
        role: string;
        phcId?: string;
        id: string;
    }): Promise<{
        id: any;
        patient: {
            id: any;
            name: any;
            age: any;
            gender: any;
            phone: any;
            village: any;
            houseNumber: any;
        };
        asha: {
            id: any;
            name: any;
        };
        phc: {
            id: any;
            name: any;
        };
        bpSystolic: any;
        bpDiastolic: any;
        sugar: any;
        familyHistory: any;
        lowActivity: any;
        tobaccoUse: any;
        symptoms: any;
        riskLevel: any;
        riskReasons: any[];
        consentGiven: any;
        status: any;
        createdAt: any;
        updatedAt: any;
        doctorNotes: any;
        diagnosis: any;
        prescription: any;
        resolvedAt: any;
        resolvedBy: any;
    }>;
    create(createScreeningDto: CreateScreeningDto): Promise<{
        id: any;
        patient: {
            id: any;
            name: any;
            age: any;
            gender: any;
            phone: any;
            village: any;
            houseNumber: any;
        };
        asha: {
            id: any;
            name: any;
        };
        phc: {
            id: any;
            name: any;
        };
        bpSystolic: any;
        bpDiastolic: any;
        sugar: any;
        familyHistory: any;
        lowActivity: any;
        tobaccoUse: any;
        symptoms: any;
        riskLevel: any;
        riskReasons: any[];
        consentGiven: any;
        status: any;
        createdAt: any;
        updatedAt: any;
        doctorNotes: any;
        diagnosis: any;
        prescription: any;
        resolvedAt: any;
        resolvedBy: any;
    }>;
    update(id: string, updateDto: any, currentUser: {
        role: string;
        phcId?: string;
        name: string;
    }): Promise<{
        id: any;
        patient: {
            id: any;
            name: any;
            age: any;
            gender: any;
            phone: any;
            village: any;
            houseNumber: any;
        };
        asha: {
            id: any;
            name: any;
        };
        phc: {
            id: any;
            name: any;
        };
        bpSystolic: any;
        bpDiastolic: any;
        sugar: any;
        familyHistory: any;
        lowActivity: any;
        tobaccoUse: any;
        symptoms: any;
        riskLevel: any;
        riskReasons: any[];
        consentGiven: any;
        status: any;
        createdAt: any;
        updatedAt: any;
        doctorNotes: any;
        diagnosis: any;
        prescription: any;
        resolvedAt: any;
        resolvedBy: any;
    }>;
}

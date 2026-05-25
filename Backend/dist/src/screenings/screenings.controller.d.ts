import { ScreeningsService } from './screenings.service';
import { CreateScreeningDto } from './dto/create-screening.dto';
import { UpdateScreeningStatusDto } from './dto/update-screening-status.dto';
export declare class ScreeningsController {
    private readonly screeningsService;
    constructor(screeningsService: ScreeningsService);
    findAll(currentUser: any, riskLevel?: string, status?: string, village?: string, search?: string): Promise<{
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
    findOne(id: string, currentUser: any): Promise<{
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
    updateStatus(id: string, updateScreeningStatusDto: UpdateScreeningStatusDto, currentUser: any): Promise<{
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
    update(id: string, updateDto: any, currentUser: any): Promise<{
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

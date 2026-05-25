import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
export declare class PatientsController {
    private readonly patientsService;
    constructor(patientsService: PatientsService);
    findAll(currentUser: any): Promise<{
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
    findOne(id: string, currentUser: any): Promise<{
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
    update(id: string, updatePatientDto: UpdatePatientDto, currentUser: any): Promise<{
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

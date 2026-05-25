export declare class CreateScreeningDto {
    patientId: string;
    ashaId: string;
    phcId: string;
    bpSystolic: number;
    bpDiastolic: number;
    sugar: number;
    familyHistory?: boolean;
    lowActivity?: boolean;
    tobaccoUse?: boolean;
    symptoms?: string;
    riskLevel: 'RED' | 'YELLOW' | 'GREEN';
    riskReasons: string[];
    consentGiven?: boolean;
}

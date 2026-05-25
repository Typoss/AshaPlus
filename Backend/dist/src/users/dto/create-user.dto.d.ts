export declare class CreateUserDto {
    name: string;
    email: string;
    role: 'ADMIN' | 'DOCTOR' | 'ASHA';
    password: string;
    village?: string;
    phcId?: string;
    active?: boolean;
}

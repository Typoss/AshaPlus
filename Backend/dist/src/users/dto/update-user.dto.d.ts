export declare class UpdateUserDto {
    name?: string;
    email?: string;
    role?: 'ADMIN' | 'DOCTOR' | 'ASHA';
    password?: string;
    village?: string;
    phcId?: string;
    active?: boolean;
}

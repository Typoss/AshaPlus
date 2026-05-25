import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(filters: {
        role?: string;
        active?: string;
        search?: string;
    }): Promise<{
        id: string;
        name: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        role: string;
        village: string | null;
        phc: {
            id: string;
            name: string;
        } | null;
        phcId: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        email: string;
        role: string;
        phcId: string | null;
        phcName: string | null;
        village: string | null;
        active: boolean;
    }>;
    create(createUserDto: CreateUserDto): Promise<{
        id: string;
        name: string;
        active: boolean;
        createdAt: Date;
        email: string;
        role: string;
        village: string | null;
        phcId: string | null;
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        id: string;
        name: string;
        active: boolean;
        updatedAt: Date;
        email: string;
        role: string;
        village: string | null;
        phcId: string | null;
    }>;
    updateActive(id: string, active: boolean): Promise<{
        id: string;
        name: string;
        active: boolean;
        email: string;
        role: string;
    }>;
    remove(id: string): Promise<{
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
    }>;
}

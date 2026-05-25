import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateActiveDto } from './dto/update-active.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(role?: string, active?: string, search?: string): Promise<{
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
    updateActive(id: string, updateActiveDto: UpdateActiveDto): Promise<{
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

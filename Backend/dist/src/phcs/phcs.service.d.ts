import { PrismaService } from '../prisma/prisma.service';
import { CreatePhcDto } from './dto/create-phc.dto';
import { UpdatePhcDto } from './dto/update-phc.dto';
export declare class PhcsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        name: string;
        district: string;
        state: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        district: string;
        state: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(createPhcDto: CreatePhcDto): Promise<{
        id: string;
        name: string;
        district: string;
        state: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, updatePhcDto: UpdatePhcDto): Promise<{
        id: string;
        name: string;
        district: string;
        state: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}

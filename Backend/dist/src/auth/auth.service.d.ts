import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    private readonly configService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService);
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            name: string;
            email: string;
            role: string;
            phcId: string | null;
            phcName: string | null;
            village: string | null;
            active: true;
        };
    }>;
    validateUserFromToken(userId: string): Promise<{
        id: string;
        name: string;
        email: string;
        role: string;
        phcId: string | null;
        phcName: string | null;
        village: string | null;
        active: true;
    }>;
}

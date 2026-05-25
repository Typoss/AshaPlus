import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    me(userId: string): Promise<{
        id: string;
        name: string;
        email: string;
        role: string;
        phcId: string | null;
        phcName: string | null;
        village: string | null;
        active: true;
    }>;
    logout(): Promise<{
        success: boolean;
        message: string;
    }>;
}

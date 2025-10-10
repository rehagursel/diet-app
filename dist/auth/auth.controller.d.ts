import { AuthService } from "./auth.service";
import { RegisterAuthDto } from "./dto/register-auth.dto";
import { LoginAuthDto } from "./dto/login-auth.dto";
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterAuthDto): Promise<{
        success: boolean;
        data: import("./auth.service").AuthResponse;
        message: string;
    }>;
    login(loginDto: LoginAuthDto): Promise<{
        success: boolean;
        data: import("./auth.service").AuthResponse;
        message: string;
    }>;
}

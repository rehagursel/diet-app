import { UsersService } from "../users/users.service";
import { JwtService } from "@nestjs/jwt";
import { RegisterAuthDto } from "./dto/register-auth.dto";
export interface AuthResponse {
    user: {
        id: number;
        name: string;
        surname: string;
        email: string;
        profileImage: string | null;
        createdAt: Date;
        updatedAt: Date;
    };
    token: string;
    refreshToken: string;
}
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(registerDto: RegisterAuthDto): Promise<AuthResponse>;
    login(email: string, password: string): Promise<AuthResponse>;
}

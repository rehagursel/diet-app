import { UsersService } from "../users/users.service";
import { JwtService } from "@nestjs/jwt";
import { Prisma } from "@prisma/client";
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    signUp(userCreateInput: Prisma.UserCreateInput): Promise<{
        accessToken: string;
    }>;
    signIn(email: string, pass: string): Promise<{
        accessToken: string;
    }>;
}

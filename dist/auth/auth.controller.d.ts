import { AuthService } from "./auth.service";
import { SignUpAuthDto } from "./dto/signup-auth.dto";
import { SignInAuthDto } from "./dto/signin-auth.dto";
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    signUp(signUpDto: SignUpAuthDto): Promise<{
        accessToken: string;
    }>;
    signIn(signInDto: SignInAuthDto): Promise<{
        accessToken: string;
    }>;
}

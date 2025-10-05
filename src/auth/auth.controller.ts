import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { SignUpAuthDto } from "./dto/signup-auth.dto";
import { SignInAuthDto } from "./dto/signin-auth.dto";

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.CREATED)
  @Post("signup")
  signUp(@Body() signUpDto: SignUpAuthDto) {
    const { email, password, firstName, lastName } = signUpDto;
    return this.authService.signUp({ email, password, firstName, lastName });
  }

  @HttpCode(HttpStatus.OK)
  @Post("signin")
  signIn(@Body() signInDto: SignInAuthDto) {
    return this.authService.signIn(signInDto.email, signInDto.password);
  }
}

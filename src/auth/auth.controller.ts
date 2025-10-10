import { Body, Controller, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { RegisterAuthDto } from "./dto/register-auth.dto";
import { LoginAuthDto } from "./dto/login-auth.dto";
import { ApiRegister, ApiLogin } from "../common/decorators/api-standard-responses.decorator";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post("register")
  @ApiRegister()
  async register(@Body() registerDto: RegisterAuthDto) {
    const result = await this.authService.register(registerDto);
    return {
      success: true,
      data: result,
      message: "Account created successfully",
    };
  }

  @Post("login")
  @ApiLogin()
  async login(@Body() loginDto: LoginAuthDto) {
    const result = await this.authService.login(loginDto.email, loginDto.password);
    return {
      success: true,
      data: result,
      message: "Login successful",
    };
  }
}

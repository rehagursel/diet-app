import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
  BadRequestException,
} from "@nestjs/common";
import { UsersService } from "../users/users.service";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";
import { RegisterAuthDto } from "./dto/register-auth.dto";
import { CustomLogger } from "../common/logger/logger.service";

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

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private logger: CustomLogger,
  ) {}

  /**
   * Register a new user
   */
  async register(registerDto: RegisterAuthDto): Promise<AuthResponse> {
    const { email, password, confirmPassword, name, surname, agreedToTerms } = registerDto;

    if (password !== confirmPassword) {
      this.logger.warn(`Password mismatch for email: ${email}`, "AuthService");
      throw new BadRequestException("Passwords do not match");
    }

    if (!agreedToTerms) {
      this.logger.warn(`Terms not agreed for email: ${email}`, "AuthService");
      throw new BadRequestException("You must agree to the Terms of Service and Privacy Policy");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const user = await this.usersService.createUser({
        email,
        password: hashedPassword,
        name,
        surname,
      });

      this.logger.log(`User registered successfully: ${email} (ID: ${user.id})`, "AuthService");

      const payload = { email: user.email, sub: user.id };
      const token = this.jwtService.sign(payload);
      const refreshToken = this.jwtService.sign(payload, { expiresIn: "7d" });

      return {
        user: {
          id: user.id,
          name: user.name,
          surname: user.surname,
          email: user.email,
          profileImage: user.profileImage,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
        token,
        refreshToken,
      };
    } catch (error) {
      if (error instanceof Error) {
        this.logger.error(`Registration failed for email: ${email}`, error.stack, "AuthService");
      }
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
          this.logger.error(`Email already exists: ${email}`, error.stack, "AuthService");
          throw new ConflictException("Email already in use");
        }
      }
      throw new InternalServerErrorException("Failed to create account");
    }
  }

  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    const user = await this.usersService.findOne({ email });
    if (!user) {
      this.logger.warn(`User not found: ${email}`, "AuthService");
      throw new UnauthorizedException("Invalid credentials");
    }

    const isPasswordMatching = await bcrypt.compare(password, user.password);
    if (!isPasswordMatching) {
      this.logger.warn(`Invalid password for email: ${email}`, "AuthService");
      throw new UnauthorizedException("Invalid credentials");
    }

    this.logger.log(`User logged in successfully: ${email} (ID: ${user.id})`, "AuthService");

    const payload = { email: user.email, sub: user.id };
    const token = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, { expiresIn: "7d" });

    return {
      user: {
        id: user.id,
        name: user.name,
        surname: user.surname,
        email: user.email,
        profileImage: user.profileImage,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token,
      refreshToken,
    };
  }
}

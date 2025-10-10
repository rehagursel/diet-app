import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsBoolean,
} from "class-validator";

export class RegisterAuthDto {
  /** User's first name */
  @IsString()
  @IsNotEmpty()
  name!: string;

  /** User's last name */
  @IsString()
  @IsNotEmpty()
  surname!: string;

  /** User's email address */
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  /** User's password (minimum 6 characters) */
  @IsString()
  @IsNotEmpty()
  @MinLength(6, { message: "Password must be at least 6 characters long" })
  password!: string;

  /** Password confirmation (must match password) */
  @IsString()
  @IsNotEmpty()
  confirmPassword!: string;

  /** User must agree to Terms of Service and Privacy Policy */
  @IsBoolean()
  agreedToTerms!: boolean;
}

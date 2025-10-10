import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class LoginAuthDto {
  /** User's email address */
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  /** User's password */
  @IsString()
  @IsNotEmpty()
  password!: string;
}

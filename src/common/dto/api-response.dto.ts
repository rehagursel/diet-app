import { ApiProperty } from "@nestjs/swagger";

export class ApiResponseDto<T> {
  @ApiProperty({ example: true })
  success!: boolean;

  @ApiProperty()
  data!: T;

  @ApiProperty({ example: "Operation successful", required: false })
  message?: string;
}

export class ApiErrorResponseDto {
  @ApiProperty({ example: false })
  success!: boolean;

  @ApiProperty({ example: "Error message" })
  message!: string;

  @ApiProperty({ example: 400, required: false })
  statusCode?: number;

  @ApiProperty({ example: ["Field validation error"], required: false })
  errors?: string[];

  @ApiProperty({ required: false })
  timestamp?: string;
}


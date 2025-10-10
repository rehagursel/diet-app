import { applyDecorators, HttpCode, HttpStatus } from "@nestjs/common";
import { ApiResponse, ApiOperation } from "@nestjs/swagger";

/**
 * Complete decorator for Register endpoint
 */
export function ApiRegister() {
  return applyDecorators(
    HttpCode(HttpStatus.CREATED),
    ApiOperation({ summary: "Register a new user" }),
    ApiResponse({ status: 201, description: "Account created successfully" }),
    ApiResponse({ status: 409, description: "Email already in use" }),
    ApiResponse({ status: 400, description: "Validation failed" }),
    ApiResponse({ status: 500, description: "Internal server error" })
  );
}

/**
 * Complete decorator for Login endpoint
 */
export function ApiLogin() {
  return applyDecorators(
    HttpCode(HttpStatus.OK),
    ApiOperation({ summary: "Login with email and password" }),
    ApiResponse({ status: 200, description: "Login successful" }),
    ApiResponse({ status: 401, description: "Invalid credentials" }),
    ApiResponse({ status: 400, description: "Validation failed" }),
    ApiResponse({ status: 500, description: "Internal server error" })
  );
}

/**
 * Complete decorator for Get Profile endpoint
 */
export function ApiGetProfile() {
  return applyDecorators(
    ApiOperation({ summary: "Get current user profile" }),
    ApiResponse({ status: 200, description: "Profile retrieved successfully" }),
    ApiResponse({ status: 401, description: "Unauthorized" }),
    ApiResponse({ status: 500, description: "Internal server error" })
  );
}

/**
 * Complete decorator for Update Profile endpoint
 */
export function ApiUpdateProfile() {
  return applyDecorators(
    ApiOperation({ summary: "Update user profile" }),
    ApiResponse({ status: 200, description: "Profile updated successfully" }),
    ApiResponse({ status: 401, description: "Unauthorized" }),
    ApiResponse({ status: 400, description: "Validation failed" }),
    ApiResponse({ status: 500, description: "Internal server error" })
  );
}


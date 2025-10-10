"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiRegister = ApiRegister;
exports.ApiLogin = ApiLogin;
exports.ApiGetProfile = ApiGetProfile;
exports.ApiUpdateProfile = ApiUpdateProfile;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
function ApiRegister() {
    return (0, common_1.applyDecorators)((0, common_1.HttpCode)(common_1.HttpStatus.CREATED), (0, swagger_1.ApiOperation)({ summary: "Register a new user" }), (0, swagger_1.ApiResponse)({ status: 201, description: "Account created successfully" }), (0, swagger_1.ApiResponse)({ status: 409, description: "Email already in use" }), (0, swagger_1.ApiResponse)({ status: 400, description: "Validation failed" }), (0, swagger_1.ApiResponse)({ status: 500, description: "Internal server error" }));
}
function ApiLogin() {
    return (0, common_1.applyDecorators)((0, common_1.HttpCode)(common_1.HttpStatus.OK), (0, swagger_1.ApiOperation)({ summary: "Login with email and password" }), (0, swagger_1.ApiResponse)({ status: 200, description: "Login successful" }), (0, swagger_1.ApiResponse)({ status: 401, description: "Invalid credentials" }), (0, swagger_1.ApiResponse)({ status: 400, description: "Validation failed" }), (0, swagger_1.ApiResponse)({ status: 500, description: "Internal server error" }));
}
function ApiGetProfile() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiOperation)({ summary: "Get current user profile" }), (0, swagger_1.ApiResponse)({ status: 200, description: "Profile retrieved successfully" }), (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }), (0, swagger_1.ApiResponse)({ status: 500, description: "Internal server error" }));
}
function ApiUpdateProfile() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiOperation)({ summary: "Update user profile" }), (0, swagger_1.ApiResponse)({ status: 200, description: "Profile updated successfully" }), (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }), (0, swagger_1.ApiResponse)({ status: 400, description: "Validation failed" }), (0, swagger_1.ApiResponse)({ status: 500, description: "Internal server error" }));
}
//# sourceMappingURL=api-standard-responses.decorator.js.map
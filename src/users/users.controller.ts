import { Controller, Get, Put, Body } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { ApiGetProfile, ApiUpdateProfile } from "../common/decorators/api-standard-responses.decorator";

@ApiTags("users")
@Controller("users")
// @ApiBearerAuth() // JWT guard eklendiğinde açılacak
// @UseGuards(JwtAuthGuard) // JWT guard eklendiğinde açılacak
export class UsersController {

  @Get("profile")
  @ApiGetProfile()
  async getProfile() {
    // TODO: Get user ID from JWT token
    return {
      success: true,
      data: {
        message: "User profile endpoint - JWT implementation pending"
      }
    };
  }

  @Put("profile")
  @ApiUpdateProfile()
  async updateProfile(@Body() _updateData: any) {
    // TODO: Implement profile update with _updateData
    return {
      success: true,
      data: {
        message: "Update profile endpoint - Implementation pending"
      }
    };
  }
}


export declare class UsersController {
    getProfile(): Promise<{
        success: boolean;
        data: {
            message: string;
        };
    }>;
    updateProfile(_updateData: any): Promise<{
        success: boolean;
        data: {
            message: string;
        };
    }>;
}

export declare class ApiResponseDto<T> {
    success: boolean;
    data: T;
    message?: string;
}
export declare class ApiErrorResponseDto {
    success: boolean;
    message: string;
    statusCode?: number;
    errors?: string[];
    timestamp?: string;
}

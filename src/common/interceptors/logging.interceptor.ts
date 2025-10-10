import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";
import { Request, Response } from "express";
import { CustomLogger } from "../logger/logger.service";

/**
 * HTTP Logging Interceptor
 * 
 * Logs all incoming HTTP requests and outgoing responses
 * with method, URL, status code, and response time
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: CustomLogger) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    const { method, url, body } = request;
    const startTime = Date.now();

    // Log incoming request
    this.logger.log(
      `📨 Incoming Request: ${method} ${url}`,
      "HTTP"
    );

    // Log request body (exclude sensitive data)
    if (Object.keys(body || {}).length > 0) {
      const sanitizedBody = this.sanitizeBody(body);
      this.logger.debug(
        `Request Body: ${JSON.stringify(sanitizedBody)}`,
        "HTTP"
      );
    }

    return next.handle().pipe(
      tap({
        next: (data) => {
          const { statusCode } = response;
          const responseTime = Date.now() - startTime;
          
          // Log successful response
          this.logger.log(
            `✅ Response: ${method} ${url} - Status: ${statusCode} - ${responseTime}ms`,
            "HTTP"
          );

          // Log response body in debug mode
          if (data) {
            this.logger.debug(
              `Response Body: ${JSON.stringify(data).substring(0, 200)}${JSON.stringify(data).length > 200 ? "..." : ""}`,
              "HTTP"
            );
          }
        },
        error: (error) => {
          const responseTime = Date.now() - startTime;
          const statusCode = error.status || 500;
          
          // Log error response
          this.logger.error(
            `❌ Error: ${method} ${url} - Status: ${statusCode} - ${responseTime}ms`,
            error.stack,
            "HTTP"
          );
        },
      })
    );
  }

  /**
   * Remove sensitive data from request body before logging
   */
  private sanitizeBody(body: any): any {
    if (!body || typeof body !== "object") {
      return body;
    }

    const sanitized = { ...body };
    const sensitiveFields = ["password", "confirmPassword", "token", "refreshToken"];

    sensitiveFields.forEach((field) => {
      if (sanitized[field]) {
        sanitized[field] = "***REDACTED***";
      }
    });

    return sanitized;
  }
}


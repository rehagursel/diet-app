import { Injectable, LoggerService } from "@nestjs/common";
import * as winston from "winston";

@Injectable()
export class CustomLogger implements LoggerService {
  private logger: winston.Logger;

  constructor() {
    // Custom format for colorful console output
    const customFormat = winston.format.combine(
      winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
      winston.format.errors({ stack: true }),
      winston.format.printf(({ level, message, timestamp, context, stack }) => {
        const contextString = context ? `[${context}]` : "";
        const stackString = stack ? `\n${stack}` : "";
        return `${timestamp} ${level} ${contextString} ${message}${stackString}`;
      })
    );

    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || "debug",
      format: customFormat,
      transports: [
        // Console transport with colors
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize({ all: true }),
            customFormat
          ),
        }),
        // File transport for errors
        new winston.transports.File({
          filename: "logs/error.log",
          level: "error",
          format: winston.format.combine(
            winston.format.uncolorize(),
            winston.format.json()
          ),
        }),
        // File transport for all logs
        new winston.transports.File({
          filename: "logs/combined.log",
          format: winston.format.combine(
            winston.format.uncolorize(),
            winston.format.json()
          ),
        }),
      ],
    });
  }

  /**
   * Log a message at the info level
   */
  log(message: string, context?: string) {
    this.logger.info(message, { context });
  }

  /**
   * Log a message at the error level
   */
  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, { context, stack: trace });
  }

  /**
   * Log a message at the warn level
   */
  warn(message: string, context?: string) {
    this.logger.warn(message, { context });
  }

  /**
   * Log a message at the debug level
   */
  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }

  /**
   * Log a message at the verbose level
   */
  verbose(message: string, context?: string) {
    this.logger.verbose(message, { context });
  }
}


import { Global, Module } from "@nestjs/common";
import { CustomLogger } from "./logger.service";

/**
 * Global Logger Module
 * 
 * This module is marked as @Global() so it can be injected
 * anywhere in the application without importing the module
 */
@Global()
@Module({
  providers: [CustomLogger],
  exports: [CustomLogger],
})
export class LoggerModule {}


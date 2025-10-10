import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { CustomLogger } from "./common/logger/logger.service";
import { LoggingInterceptor } from "./common/interceptors/logging.interceptor";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  
  const logger = app.get(CustomLogger);
  app.useLogger(logger);
  
  app.useGlobalInterceptors(new LoggingInterceptor(logger));
  
  // Enable CORS for mobile app
  app.enableCors({
    origin: "*", // In production, specify your mobile app's origin
    credentials: true,
  });
  
  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );
  
  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter());
  
  // Set global prefix
  app.setGlobalPrefix("api");
  
  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle("AI Diet Assistant API")
    .setDescription("AI-powered diet and health application API documentation")
    .setVersion("1.0")
    .addTag("auth", "Authentication endpoints")
    .addTag("users", "User endpoints")
    .addBearerAuth()
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);
  
  await app.listen(3000);
  logger.log("🚀 Application is running on: http://localhost:3000/api", "Bootstrap");
  logger.log("📚 API Documentation: http://localhost:3000/api/docs", "Bootstrap");
}
bootstrap();

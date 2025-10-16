import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { CustomLogger } from "./common/logger/logger.service";
import { LoggingInterceptor } from "./common/interceptors/logging.interceptor";
import * as os from "os";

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
  
  const port = 3000;
  await app.listen(port, "0.0.0.0");
  
  // Get local network IP
  const networkInterfaces = os.networkInterfaces();
  let localIp = "localhost";
  
  Object.keys(networkInterfaces).forEach((interfaceName) => {
    const interfaces = networkInterfaces[interfaceName];
    interfaces?.forEach((iface) => {
      if (iface.family === "IPv4" && !iface.internal) {
        localIp = iface.address;
      }
    });
  });
  
  logger.log("🚀 Application is running on:", "Bootstrap");
  logger.log(`   - Local:   http://localhost:${port}/api`, "Bootstrap");
  logger.log(`   - Network: http://${localIp}:${port}/api`, "Bootstrap");
  logger.log("📚 API Documentation:", "Bootstrap");
  logger.log(`   - Local:   http://localhost:${port}/api/docs`, "Bootstrap");
  logger.log(`   - Network: http://${localIp}:${port}/api/docs`, "Bootstrap");
}
bootstrap();

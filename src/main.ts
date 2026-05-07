import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const selectedPort = process.env.PORT ?? 3000;
  // CORS'u tamamen aç (geçici olarak)
  app.enableCors({
    origin: true, // tüm originlere izin ver
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept, Authorization',
  });
  await app.listen(selectedPort);
  console.log(`Server is running on http://localhost:${selectedPort}`);
}
bootstrap();

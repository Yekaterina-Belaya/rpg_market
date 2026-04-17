import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:5173',
    methods: 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // (Опционально) автоматически преобразует типы
      whitelist: true, // (Опционально) удаляет поля, которых нет в DTO
    }),
  );

  await app.listen(4000);
}
bootstrap();

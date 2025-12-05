import { NestFactory, HttpAdapterHost } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AllExceptionFilter } from './all-exception-filter.js';
import { All } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.useLogger(app.get('CustomLoggerService'));
  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionFilter(httpAdapter));
  app.setGlobalPrefix('api');
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

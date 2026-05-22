import dataSource from '@config/dataSource';
import { setUpSwagger } from '@config/swagger.config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { HttpExceptionFilter } from '@shared/filters';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableVersioning();

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  await dataSource.initialize();

  app.use(cookieParser());

  app.useGlobalFilters(new HttpExceptionFilter());

  app.enableCors({});

  setUpSwagger(app);

  const configService: ConfigService = app.get(ConfigService);

  await app.listen(configService.get<number>('PORT') ?? 3000);

  ['v1', 'v2'].forEach((version) => {
    Logger.log(
      `SWAGGER ${version} URL: ` +
        configService.get<string>('ORIGIN') +
        `/${version}/docs`,
      'NestApplication',
    );
  });
}
bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './utils/exception_filter';
import { ConfigService } from '@nestjs/config';
import { ResponseInterceptor } from './utils/response.interceptor';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ApiKeyGuard } from './auth/guards/apikey.guard';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Bật CORS
  app.enableCors({
    origin: '*', // hoặc chỉ định domain Swagger UI
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  app.setGlobalPrefix('api');

  const configSwagger = new DocumentBuilder()
    .setTitle('Tmt-Project')
    .setDescription(
      'Đây là API dành cho dự án đặt vé xem phim ở TP. HCM, lấy API-key vui lòng liên hệ Chủ sở hữu !',
    )
    .setVersion('1.0')
    // .addBearerAuth() // Nếu dùng JWT
    .addBearerAuth(
      {
        type: 'apiKey',
        description: 'Nhập vào API-key. VD: Bearer [api-key]',
        name: 'Authorization',
        in: 'header'
      },
      'Bearer',
    )
    .build();

  const document = SwaggerModule.createDocument(app, configSwagger);
  SwaggerModule.setup('api', app, document);

  // app.useGlobalGuards(new ApiKeyGuard());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      stopAtFirstError: true,
       
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());
  const config = app.get(ConfigService);
  const port = config.get<number>('PORT');
  await app.listen(port ?? 8080);
}
bootstrap();

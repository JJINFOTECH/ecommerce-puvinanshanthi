import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
 
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
 
  app.use(bodyParser.json({ limit: '10mb' }));
  app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));
 
  const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:3001',
    'http://localhost:3000',
    'https://admin.shanthisarees.com',
    'https://www.shanthisarees.com',
  ];
 
  const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn('Blocked by CORS:', origin);
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',
  };
 
  app.enableCors(corsOptions);
 
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
 
  // ✅ Added lines below (safe static file config)
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });
 
  const config = new DocumentBuilder()
    .setTitle('Shanthi Sarees API')
    .setDescription('API documentation for Shanthi Sarees project')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
 
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
 
  const port = process.env.PORT || 3000;
  await app.listen(port);
 
  console.log(`✅ Server running on: http://localhost:${port}`);
  console.log(`✅ Swagger Docs: http://localhost:${port}/api`);
  console.log(`✅ Static files available at: http://localhost:${port}/uploads`);
}
bootstrap();




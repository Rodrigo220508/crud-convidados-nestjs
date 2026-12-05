
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module.js';
import { HttpErrorFilter } from './filters/http-error/http-error.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new HttpErrorFilter());

  const config = new DocumentBuilder()
    .setTitle('Biblioteca API')
    .setDescription('Projeto da UC Codificação para Back-End')
    .setVersion('1.0')
    .addTag('livros')
    .addTag('convidados')
    .build();

  const documento = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, documento);

  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();

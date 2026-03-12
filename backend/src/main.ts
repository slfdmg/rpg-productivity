import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AchievementsService } from './achievements/achievements.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('RPG Productivity API')
    .setDescription('Gamified productivity backend')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const achievementsService = app.get(AchievementsService);
  await achievementsService.ensureDefaultAchievements();

  await app.listen(3001);
}

bootstrap();
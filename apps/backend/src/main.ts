import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

import { CustomLogger } from './common/logger/logger.service';

async function bootstrap() {
  const logger = new CustomLogger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    logger: new CustomLogger('Nest'),
  });
  const configService = app.get(ConfigService);

  app.enableCors({
    origin: configService.get<string>('clientOrigin'),
    credentials: true,
  });

  const port = configService.get<number>('port') || 4000;
  await app.listen(port);

  logger.log(`🚀 Backend is running on: http://localhost:${port}`);
}

bootstrap().catch((error: unknown) => {
  const logger = new CustomLogger('Exit');
  logger.error(
    'Error starting server:',
    error instanceof Error ? error.message : String(error),
  );
  process.exit(1);
});

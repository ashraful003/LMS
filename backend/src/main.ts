import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createApp } from './app.factory';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  const app = await createApp({ docs: true });

  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port') || 4000;
  const prefix = configService.get<string>('app.prefix') || 'api/v1';

  // Enable graceful shutdown
  app.enableShutdownHooks();

  // Heartbeats come every ~10 s from every learner. Node closes idle connections after 5 s by default,
  // which would make each one a new TCP connection; stay open longer than a load balancer's 60 s idle timeout.
  const server = app.getHttpServer();
  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;

  await app.listen(port);
  logger.log(`🚀 PROSHIKHON backend API running on: http://localhost:${port}/${prefix}`);
  logger.log(`📚 Swagger / OpenAPI Documentation: http://localhost:${port}/docs`);
}

bootstrap();

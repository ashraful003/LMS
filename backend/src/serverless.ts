import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApp } from './app.factory';

/**
 * The API as one Vercel function (api/index.js loads this). The app starts on the first request of a function
 * instance and is reused by the ones after it; nothing listens on a port.
 *
 * What cannot run here: work that outlives the request (the media and certificate queues, the daily jobs) and
 * the tools a media upload needs (FFmpeg, Poppler, LibreOffice). Set DAILY_JOBS=off for this deployment.
 */
type Handler = (req: IncomingMessage, res: ServerResponse) => void;

let ready: Promise<Handler> | undefined;

async function start(): Promise<Handler> {
  const app = await createApp({ docs: false });
  await app.init();
  return app.getHttpAdapter().getInstance() as Handler;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  // A failed start (database down) must not be remembered: the next request tries again
  ready ??= start().catch((error) => {
    ready = undefined;
    throw error;
  });
  const app = await ready;
  app(req, res);
}

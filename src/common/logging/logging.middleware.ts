import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  constructor(private readonly logger: Logger) {}

  use(request: Request, response: Response, next: NextFunction) {
    // Query strings can contain credentials; log only the request path.
    const { ip, method, path } = request;
    const userAgent = request.get('user-agent');
    const start = Date.now();

    response.on('finish', () => {
      const { statusCode } = response;
      this.logger.log(
        `${method} ${path} ${statusCode} ${ip} ${userAgent} - ${
          Date.now() - start
        } ms`,
      );
    });
    next();
  }
}

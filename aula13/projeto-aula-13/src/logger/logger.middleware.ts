import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const inicio = Date.now();

    res.on('finish', () => {
      const ms = Date.now() - inicio;
      const { method, originalUrl: url } = req;
      console.log(method, url, res.statusCode, ms + 'ms');
    });

    next();
  }
}
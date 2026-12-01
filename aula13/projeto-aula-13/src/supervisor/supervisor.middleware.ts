import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class SupervisorMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const papel = req.headers['x-user-role'];

    if (papel !== 'supervisor') {
      return res.status(403).json({ message: 'Negado' });
    }

    next();
  }
}
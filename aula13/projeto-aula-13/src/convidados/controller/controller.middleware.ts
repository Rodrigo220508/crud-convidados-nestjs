import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class ControllerMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    next();
  }
}

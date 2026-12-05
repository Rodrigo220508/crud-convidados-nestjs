import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import {ZodType} from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  
  constructor(private schema: ZodType) {}

  transform(valor: unknown) {
    const r = this.schema.safeParse(valor);
    if(!r.success) {
      const erros = r.error.issues.map(
        (i) => `${i.path.join('.')}: ${i.message}`,
      );
      throw new BadRequestException(erros);
    }
    return r.data;
  }
} 

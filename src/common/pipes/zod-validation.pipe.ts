import {
  PipeTransform,
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { ZodType } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(value: unknown) {
    const resultado = this.schema.safeParse(value);

    if (!resultado.success) {
      const erros = resultado.error.issues.map(
        (erro) => `${erro.path.join('.')}: ${erro.message}`,
      );

      throw new BadRequestException(erros);
    }

    return resultado.data;
  }
}
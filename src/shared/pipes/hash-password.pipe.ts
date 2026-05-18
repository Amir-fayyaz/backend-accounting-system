import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
import { Hash } from '@shared/utils';

@Injectable()
export class HashPassword implements PipeTransform {
  transform(value: any, _: ArgumentMetadata) {
    if (value.password) value.password = Hash(value.password);

    return value;
  }
}

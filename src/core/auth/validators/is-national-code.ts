import { Injectable } from '@nestjs/common';
import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ async: false })
@Injectable()
export class IsIranianNationalIdConstraint implements ValidatorConstraintInterface {
  validate(value: string, _: ValidationArguments): boolean {
    if (!value || typeof value !== 'string') return false;

    const nationalId = value.trim();

    if (!/^\d{10}$/.test(nationalId)) return false;

    if (/^(\d)\1{9}$/.test(nationalId)) return false;

    // محاسبه چک‌دیجیت
    const checkDigit = parseInt(nationalId[9], 10);
    let sum = 0;

    for (let i = 0; i < 9; i++) {
      const digit = parseInt(nationalId[i], 10);
      sum += digit * (10 - i);
    }

    const remainder = sum % 11;

    if (remainder < 2) {
      return checkDigit === remainder;
    } else {
      return checkDigit === 11 - remainder;
    }
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid Iranian national ID (10 digits)`;
  }
}

export function IsNationalCode(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsIranianNationalIdConstraint,
    });
  };
}

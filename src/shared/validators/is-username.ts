import { validateUsername } from '@shared/utils/username-generator';
import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'IsUsername', async: false })
export class IsUsernameConstraint implements ValidatorConstraintInterface {
  validate(username: string, _: ValidationArguments): boolean {
    if (typeof username !== 'string') return false;
    const payload = validateUsername(username);
    if (payload === null) return false;
    // if (isUsernameExpired(payload)) return false;
    return true;
  }

  defaultMessage(args: ValidationArguments): string {
    return `Username "${args.value}" is not a valid username`;
  }
}

export function IsUsername(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsUsernameConstraint,
    });
  };
}

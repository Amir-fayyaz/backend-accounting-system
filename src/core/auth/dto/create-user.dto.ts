import { ApplicationMainRoles } from '@shared/enums';
import { NotExists } from '@shared/validators';
import {
  IsEnum,
  IsOptional,
  IsPhoneNumber,
  IsString,
  MinLength,
} from 'class-validator';
import { User } from '../entities/user.entity';
import { IsNationalCode } from '../validators';
export class CreateUserDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @NotExists(User)
  @IsPhoneNumber('IR')
  phone?: string;

  @IsOptional()
  @IsNationalCode()
  @NotExists(User)
  nationalCode?: string;

  @NotExists(User)
  @MinLength(5, { message: 'username must be an 5 char atLeast' })
  username: string;

  @IsString()
  @MinLength(8, { message: 'password must be an 8 char atLeast' })
  password: string;

  @IsEnum(ApplicationMainRoles)
  role: ApplicationMainRoles;
}

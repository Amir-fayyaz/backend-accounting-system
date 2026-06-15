import { ApplicationMainRoles } from '@shared/enums';

export type JwtPayload = {
  sub: string;
  role?: ApplicationMainRoles;
  permissions?: string[];
};

import { BaseApplicationEntity } from '@shared/abstract';
import { ApplicationMainRoles } from '@shared/enums';
import { Column, Entity } from 'typeorm';

@Entity()
export class User extends BaseApplicationEntity {
  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ unique: true, nullable: true })
  phone: string;

  @Column({ unique: true, nullable: true })
  nationalCode: string;

  @Column({ unique: true })
  username: string;

  @Column({ nullable: false })
  password: string;

  @Column({ nullable: true })
  refreshToken: string;

  @Column({ type: 'enum', enum: ApplicationMainRoles })
  role: ApplicationMainRoles;
}

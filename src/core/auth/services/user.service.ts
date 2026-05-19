import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotFoundTemplate } from '@shared/exceptions';
import {
  FilterOperator,
  paginate,
  Paginated,
  PaginateQuery,
} from 'nestjs-paginate';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '../entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    const newUser = this.repo.create(dto);

    return await this.repo.save(newUser);
  }

  async findAll(query: PaginateQuery, url: string): Promise<Paginated<User>> {
    return await paginate(query, this.repo, {
      sortableColumns: ['createdAt'],
      defaultSortBy: [['createdAt', 'DESC']],
      relations: [],
      select: [
        'id',
        'createdAt',
        'updatedAt',
        'firstName',
        'lastName',
        'phone',
        'username',
        'nationalCode',
        'role',
      ],

      filterableColumns: {
        role: [FilterOperator.EQ],
        nationalCode: [FilterOperator.EQ],
        username: [FilterOperator.ILIKE],
      },

      origin: url,
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.repo.findOne({
      where: { id },
      select: [
        'id',
        'createdAt',
        'updatedAt',
        'firstName',
        'lastName',
        'phone',
        'username',
        'nationalCode',
        'role',
      ],
    });

    if (!user) throw new NotFoundTemplate('user');

    return user;
  }
}

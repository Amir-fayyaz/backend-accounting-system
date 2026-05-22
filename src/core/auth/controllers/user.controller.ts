import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import { PaginationOptions, Url } from '@shared/decorators';
import { ApplicationMainRoles } from '@shared/enums';
import { HashPassword, NotEmptyBodyPipe } from '@shared/pipes';
import { Paginate, PaginateQuery } from 'nestjs-paginate';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserService } from '../services/user.service';

@Controller('users')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Post()
  async create(@Body(HashPassword) dto: CreateUserDto) {
    return await this.service.create(dto);
  }

  @Get()
  @PaginationOptions({
    sortOptions: [{ example: 'createdAt:DESC' }],
    filterOptions: [
      {
        field: 'role',
        enum: ApplicationMainRoles,
        example: `$eq:${ApplicationMainRoles.MAIN_OWNER}`,
      },
      { field: 'nationalCode', example: '$eq:0927206986' },
      { field: 'username', example: '$ilike:alone' },
    ],
  })
  async findAll(@Paginate() query: PaginateQuery, @Url() url: string) {
    return await this.service.findAll(query, url);
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.service.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(NotEmptyBodyPipe) dto: UpdateUserDto,
  ) {
    return await this.service.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.service.remove(id);
  }
}

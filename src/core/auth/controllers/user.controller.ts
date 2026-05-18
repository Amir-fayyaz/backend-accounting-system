import { Body, Controller, Post } from '@nestjs/common';
import { HashPassword } from '@shared/pipes';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserService } from '../services/user.service';

@Controller('users')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Post()
  async create(@Body(HashPassword) dto: CreateUserDto) {
    return await this.service.create(dto);
  }
}

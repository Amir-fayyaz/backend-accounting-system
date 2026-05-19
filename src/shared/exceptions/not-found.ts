import { HttpException, HttpStatus } from '@nestjs/common';

export class NotFoundTemplate extends HttpException {
  constructor(field?: string) {
    super(`${field} not found`, HttpStatus.NOT_FOUND);
  }
}

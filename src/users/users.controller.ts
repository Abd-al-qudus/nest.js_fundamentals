import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get()
  getAllUsers(@Query('role') role?: 'ADMIN' | 'ENGINEER' | 'INTERN') {
    return { role };
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return { id };
  }

  @Post()
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  createUser(@Body() user: {}) {
    return user;
  }

  @Patch(':id')
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  updateUser(@Param('id') id: string, @Body() user: {}) {
    return { id, ...user };
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return { id };
  }
}

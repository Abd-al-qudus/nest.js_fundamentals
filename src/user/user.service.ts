import { Injectable } from '@nestjs/common';
import { User } from '../../generated/prisma/client.js';
import { DatabaseService } from '../database/database.service.js';
import { UserUpdateDto } from './dto/index.js';

@Injectable()
export class UserService {
  constructor(private readonly databaseService: DatabaseService) {}
  // create(createUserDto: CreateUserDto) {
  //   return 'This action adds a new user';
  // }

  findMe(user: User) {
    return user;
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  async update(userId: number, updateUserDto: UserUpdateDto) {
    try {
      const user = await this.databaseService.user.update({
        where: { id: userId },
        data: {
          ...updateUserDto,
        },
      });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...retObj } = user;
      return retObj;
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return error;
    }
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}

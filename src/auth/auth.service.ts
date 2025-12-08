import { ForbiddenException, Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import * as dto from './dto/index.js';
import * as argon from 'argon2';
import { JwtService } from '@nestjs/jwt';
import 'dotenv/config';

@Injectable()
export class AuthService {
  constructor(
    private databaseService: DatabaseService,
    private jwt: JwtService,
  ) {}

  async signup(signUpDto: dto.AuthDto): Promise<
    | {
        id: number;
        email: string;
        createdAt: Date;
        updatedAt: Date;
        fullname: string | null;
      }
    | Error
  > {
    try {
      const hash = await argon.hash(signUpDto.password);
      const user = await this.databaseService.user.create({
        data: {
          email: signUpDto.email,
          password: hash,
        },
        select: {
          id: true,
          email: true,
          createdAt: true,
          updatedAt: true,
          fullname: true,
        },
      });
      return user;
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return error;
    }
  }

  async signin(
    signInDto: dto.AuthDto,
  ): Promise<{ access_token: string } | Error> {
    try {
      const user = await this.databaseService.user.findUnique({
        where: {
          email: signInDto.email,
        },
      });

      if (!user) {
        throw new ForbiddenException('user does not exist');
      }

      const verifyPassword = await argon.verify(
        user.password,
        signInDto.password,
      );
      if (!verifyPassword) {
        throw new ForbiddenException('incorrect password');
      }

      const token = await this.signJwt(user.id, user.email);
      return {
        access_token: token,
      };
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return error;
    }
  }

  async signJwt(id: number, email: string): Promise<string> {
    const payload = {
      sub: id,
      email,
    };
    const token = await this.jwt.signAsync(payload, {
      expiresIn: '15m',
      secret: process.env.JWT_SECRET,
    });

    return token;
  }
}

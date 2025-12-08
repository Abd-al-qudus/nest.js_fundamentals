import { Injectable } from '@nestjs/common';
import { CreateBookmarkDto } from './dto/create-bookmark.dto.js';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto.js';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class BookmarkService {
  constructor(private readonly databaseService: DatabaseService) {}
  async create(
    userId: number,
    createBookmarkDto: CreateBookmarkDto,
  ): Promise<
    { link: string; title: string; description: string | null } | Error
  > {
    try {
      if (!userId || !createBookmarkDto)
        throw new Error('incomplete request payload');
      const bookmark = await this.databaseService.bookmark.create({
        data: {
          userId: userId,
          link: createBookmarkDto.link,
          title: createBookmarkDto.title,
          description: createBookmarkDto.description,
        },
        select: {
          id: true,
          link: true,
          title: true,
          description: true,
        },
      });
      return bookmark;
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return error;
    }
  }

  findAll(userId: number) {
    return this.databaseService.bookmark.findMany({
      where: { userId: userId },
      select: {
        id: true,
        link: true,
        description: true,
        title: true,
      },
    });
  }

  findOne(userId: number, id: number) {
    return this.databaseService.bookmark.findUnique({
      where: { id, userId },
      select: {
        id: true,
        link: true,
        description: true,
        title: true,
      },
    });
  }

  async update(
    userId: number,
    id: number,
    updateBookmarkDto: UpdateBookmarkDto,
  ): Promise<
    { link: string; title: string; description: string | null } | Error
  > {
    try {
      if (!userId || !id || !updateBookmarkDto)
        throw new Error('incomplete request payload');
      const update = await this.databaseService.bookmark.update({
        where: { id, userId },
        data: {
          ...(updateBookmarkDto.link && { link: updateBookmarkDto.link }),
          ...(updateBookmarkDto.title && { title: updateBookmarkDto.title }),
          ...(updateBookmarkDto.description && {
            description: updateBookmarkDto.description,
          }),
        },
        select: {
          id: true,
          link: true,
          description: true,
          title: true,
        },
      });
      return update;
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return error;
    }
  }

  remove(userId: number, id: number) {
    try {
      return this.databaseService.bookmark.delete({
        where: { id, userId },
        select: {
          id: true,
          link: true,
          description: true,
          title: true,
        },
      });
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return error;
    }
  }
}

import { Module } from '@nestjs/common';
import { BookmarkService } from './bookmark.service.js';
import { BookmarkController } from './bookmark.controller.js';

@Module({
  controllers: [BookmarkController],
  providers: [BookmarkService],
})
export class BookmarkModule {}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EmployeesModule } from './employees/employees.module.js';
import { UsersModule } from './users/users.module.js';
import { DatabaseModule } from './database/database.module.js';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { CustomLoggerModule } from './custom-logger/custom-logger.module.js';

@Module({
  imports: [EmployeesModule, UsersModule, DatabaseModule, ThrottlerModule.forRoot([{
    name: 'short',
    ttl: 1000,
    limit: 3,
  },
  {
    name: 'long',
    ttl: 60000,
    limit: 100
  }]), CustomLoggerModule],
  controllers: [AppController],
  providers: [AppService, {
    provide: APP_GUARD,
    useClass: ThrottlerGuard
  }],
})
export class AppModule {}

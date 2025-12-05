import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

const connectionString: string = process.env.DATABASE_URL as string;

const adapter = new PrismaPg({ connectionString });

@Injectable()
export class DatabaseService extends PrismaClient {
  constructor() {
    super({ adapter: adapter, log: ['query', 'info', 'warn', 'error'] });
  }
}

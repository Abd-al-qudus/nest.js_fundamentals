import { Injectable, ConsoleLogger } from '@nestjs/common';
import * as fs from 'fs';
import { promises as fsPromises } from 'fs'
import * as path from 'path'

@Injectable()
export class CustomLoggerService extends ConsoleLogger {
  async logToFile(entry: string) {
    const formattedEntry = `${Intl.DateTimeFormat('en-US', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'UTC'
    }).format(new Date())}\t${entry}\n`;

    try {
      const logsDir = path.join(__dirname, '..', '..', 'logs');
      const logFile = path.join(logsDir, 'myLogFile.log');

      // DEBUG: show resolved paths and existence check
    //   console.log(`custom-logger: resolved logsDir=${logsDir}`);
      const exists = fs.existsSync(logsDir);
    //   console.log(`custom-logger: existsSync(logsDir) => ${exists}`);

      if (!exists) {
        // Use recursive to avoid errors if intermediate folders don't exist
        await fsPromises.mkdir(logsDir, { recursive: true });
        // console.log(`custom-logger: created logsDir; will append to ${logFile}`);
      }

      await fsPromises.appendFile(logFile, formattedEntry, { encoding: 'utf8' });
    //   console.log(`custom-logger: appended log entry to ${logFile}`);
      } catch (error) {
      // Log full error for better debugging
      if (error instanceof Error) {
        console.error('custom-logger error:', error);
      } else {
        console.error('custom-logger unknown error:', error);
      }
    }
  }

  log(message: any, context?: string) {
    const entry = `${context}\t${message}`;
    this.logToFile(entry);
    super.log(message, context);
  }

  error(message: any, stackOrContext?: string) {
    const entry = `${stackOrContext}\t${message}`;
    console.log(entry)
    super.error(message, stackOrContext);
  }
}

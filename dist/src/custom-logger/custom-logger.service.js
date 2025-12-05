var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, ConsoleLogger } from '@nestjs/common';
import * as fs from 'fs';
import { promises as fsPromises } from 'fs';
import * as path from 'path';
let CustomLoggerService = class CustomLoggerService extends ConsoleLogger {
    async logToFile(entry) {
        const formattedEntry = `${Intl.DateTimeFormat('en-US', {
            dateStyle: 'short',
            timeStyle: 'short',
            timeZone: 'UTC'
        }).format(new Date())}\t${entry}\n`;
        try {
            const logsDir = path.join(__dirname, '..', '..', 'logs');
            const logFile = path.join(logsDir, 'myLogFile.log');
            console.log(`custom-logger: resolved logsDir=${logsDir}`);
            const exists = fs.existsSync(logsDir);
            console.log(`custom-logger: existsSync(logsDir) => ${exists}`);
            if (!exists) {
                await fsPromises.mkdir(logsDir, { recursive: true });
                console.log(`custom-logger: created logsDir; will append to ${logFile}`);
            }
            await fsPromises.appendFile(logFile, formattedEntry, { encoding: 'utf8' });
            console.log(`custom-logger: appended log entry to ${logFile}`);
        }
        catch (error) {
            if (error instanceof Error) {
                console.error('custom-logger error:', error);
            }
            else {
                console.error('custom-logger unknown error:', error);
            }
        }
    }
    log(message, context) {
        const entry = `${context}\t${message}`;
        this.logToFile(entry);
        super.log(message, context);
    }
    error(message, stackOrContext) {
        const entry = `${stackOrContext}\t${message}`;
        console.log(entry);
        super.error(message, stackOrContext);
    }
};
CustomLoggerService = __decorate([
    Injectable()
], CustomLoggerService);
export { CustomLoggerService };
//# sourceMappingURL=custom-logger.service.js.map
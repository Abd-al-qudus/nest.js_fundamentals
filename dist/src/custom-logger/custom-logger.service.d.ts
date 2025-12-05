import { ConsoleLogger } from '@nestjs/common';
export declare class CustomLoggerService extends ConsoleLogger {
    logToFile(entry: string): Promise<void>;
    log(message: any, context?: string): void;
    error(message: any, stackOrContext?: string): void;
}

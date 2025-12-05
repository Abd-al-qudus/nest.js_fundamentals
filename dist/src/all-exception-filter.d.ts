import { ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
export declare class AllExceptionFilter extends BaseExceptionFilter {
    private readonly logger;
    catch(exception: any, host: ArgumentsHost): void;
}

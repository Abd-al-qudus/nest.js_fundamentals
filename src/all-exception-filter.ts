import { Catch, ArgumentsHost, HttpStatus, HttpException} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Request, Response } from 'express'
import { CustomLoggerService } from './custom-logger/custom-logger.service.js';
import { PrismaClientValidationError } from '@prisma/client/runtime/client';

type MyCustomResponse = {
  statusCode: number,
  timestamp: string,
  path: string,
  response: string | object,
}

@Catch()
export class AllExceptionFilter extends BaseExceptionFilter {
  private readonly logger = new CustomLoggerService(AllExceptionFilter.name);
  
  catch(exception: any, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const myResponseObj: MyCustomResponse = {
      statusCode: 500,
      timestamp: new Date().toISOString(),
      path: request.url,
      response: ''
    }

    if (exception instanceof HttpException) {
      myResponseObj.statusCode = exception.getStatus();
      myResponseObj.response = exception.getResponse();
    } else if (exception instanceof PrismaClientValidationError) {
      myResponseObj.statusCode = 422,
      myResponseObj.response = exception.message.replaceAll(/\n/g, ' ');
    } else {
      myResponseObj.statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
      myResponseObj.response = 'Internal server error';
    }
    response.status(myResponseObj.statusCode).json(myResponseObj).json(myResponseObj);
    this.logger.error(myResponseObj.response, AllExceptionFilter.name);

    super.catch(exception, host);
  }
}
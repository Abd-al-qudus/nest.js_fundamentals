var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var AllExceptionFilter_1;
import { Catch, HttpStatus, HttpException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { CustomLoggerService } from './custom-logger/custom-logger.service.js';
import { PrismaClientValidationError } from '@prisma/client/runtime/client';
let AllExceptionFilter = AllExceptionFilter_1 = class AllExceptionFilter extends BaseExceptionFilter {
    logger = new CustomLoggerService(AllExceptionFilter_1.name);
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const myResponseObj = {
            statusCode: 500,
            timestamp: new Date().toISOString(),
            path: request.url,
            response: ''
        };
        if (exception instanceof HttpException) {
            myResponseObj.statusCode = exception.getStatus();
            myResponseObj.response = exception.getResponse();
        }
        else if (exception instanceof PrismaClientValidationError) {
            myResponseObj.statusCode = 422,
                myResponseObj.response = exception.message.replaceAll(/\n/g, ' ');
        }
        else {
            myResponseObj.statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
            myResponseObj.response = 'Internal server error';
        }
        response.status(myResponseObj.statusCode).json(myResponseObj).json(myResponseObj);
        this.logger.error(myResponseObj.response, AllExceptionFilter_1.name);
        super.catch(exception, host);
    }
};
AllExceptionFilter = AllExceptionFilter_1 = __decorate([
    Catch()
], AllExceptionFilter);
export { AllExceptionFilter };
//# sourceMappingURL=all-exception-filter.js.map
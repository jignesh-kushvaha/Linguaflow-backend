import { ArgumentsHost, Catch, HttpException, HttpStatus } from "@nestjs/common";
import { BaseExceptionFilter } from "@nestjs/core";
import {JsonWebTokenError} from '@nestjs/jwt';
type MyResponse = {
    statusCode: number;
    timestamp: string;
    path: string;
    response: string | object;
}

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost){
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        
        const MyResponseObj: MyResponse = {
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
            timestamp: new Date().toISOString(),
            path: request.url,
            response: 'Internal server error',
        }
        if(exception instanceof HttpException)
        {
            MyResponseObj.statusCode = exception.getStatus();
            MyResponseObj.response = exception.getResponse();
        }else if(exception instanceof JsonWebTokenError){
            MyResponseObj.statusCode = HttpStatus.UNAUTHORIZED;
            MyResponseObj.response = exception.message;
        }else {
            MyResponseObj.statusCode = HttpStatus.BAD_REQUEST;
            MyResponseObj.response = (exception as any)?.message || 'Bad Request';
        }
        response.status(MyResponseObj.statusCode).json(MyResponseObj);
        console.error(AllExceptionsFilter.name, MyResponseObj);
        super.catch(exception, host);
    }
}
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseMessageKey } from '../decorators/response.decorator';

@Injectable()
export class ResponseFormatInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    const message = Reflect.getMetadata(ResponseMessageKey, context.getHandler());
    return next.handle().pipe(
      map((data) => {
        response.statusCode = response.statusCode ?? 201;

        if (typeof data === 'string' && !message) {
          return {
            status: 'success',
            message: data,
            data: {},
          };
        }

        return {
          status: 'success',
          message: message || 'Operation successful',
          data: data || {},
        };
      }),
    );
  }
}

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Response } from 'express';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const http = context.switchToHttp();
    const request = http.getRequest<{ method: string; url: string }>();
    const { method, url } = request;
    const now = Date.now();

    return next.handle().pipe(
      tap(() => {
        const response: Response = http.getResponse<Response>();
        const statusCode = response.statusCode;
        const duration = Date.now() - now;

        this.logger.log(
          `${method} ${url} ${this.getStatusColor(statusCode)}${statusCode}\x1b[0m ${duration}ms`,
        );
      }),
    );
  }

  private getStatusColor(status: number): string {
    if (status >= 500) return '\x1b[31m';
    if (status >= 400) return '\x1b[33m';
    if (status >= 300) return '\x1b[36m';
    if (status >= 200) return '\x1b[32m';
    return '\x1b[0m';
  }
}

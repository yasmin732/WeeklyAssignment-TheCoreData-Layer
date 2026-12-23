import {
  ArgumentsHost, Catch, ConflictException, ExceptionFilter, HttpException,
} from '@nestjs/common';

@Catch()
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    if (
      typeof exception === 'object' &&
      exception !== null &&
      'code' in exception &&
      (exception as { code?: number }).code === 11000
    ) {
      const response = host.switchToHttp().getResponse();
      const conflict = new ConflictException('A record with this value already exists');
      response.status(conflict.getStatus()).json(conflict.getResponse());
      return;
    }

    if (exception instanceof HttpException) {
      const response = host.switchToHttp().getResponse();
      response.status(exception.getStatus()).json(exception.getResponse());
      return;
    }

    const response = host.switchToHttp().getResponse();
    response.status(500).json({ statusCode: 500, message: 'Internal server error' });
  }
}

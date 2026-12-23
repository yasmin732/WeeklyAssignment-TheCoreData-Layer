import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { APP_FILTER } from '@nestjs/core';
import { CommunitiesModule } from './core/communities/communities.module';
import { UsersModule } from './core/users/users.module';
import { MongoExceptionFilter } from './common/filters/mongo-exception.filter';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/umoja-community',
    ),
    UsersModule,
    CommunitiesModule,
  ],
  providers: [{ provide: APP_FILTER, useClass: MongoExceptionFilter }],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { FetchService } from './fetch.service';
import { FetchController } from './fetch.controller';
import { HttpModule } from '@nestjs/axios';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [FetchController],
  providers: [FetchService],
  imports:[HttpModule,PrismaModule]
})
export class FetchModule {}

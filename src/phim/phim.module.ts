import { Module } from '@nestjs/common';
import { PhimService } from './phim.service';
import { PhimController } from './phim.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [PhimController],
  providers: [PhimService],
  imports:[PrismaModule]
})
export class PhimModule {}

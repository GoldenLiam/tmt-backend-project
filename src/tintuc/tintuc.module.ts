import { Module } from '@nestjs/common';
import { TintucService } from './tintuc.service';
import { TintucController } from './tintuc.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [TintucController],
  providers: [TintucService],
  imports:[PrismaModule]
})
export class TintucModule {}

import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { GatewayModule } from './gateway/gateway.module';
import { FetchModule } from './fetch/fetch.module';
import { PhimModule } from './phim/phim.module';
import { TintucModule } from './tintuc/tintuc.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    FetchModule,
    PhimModule,
    TintucModule,
    // GatewayModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

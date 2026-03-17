import { Module } from '@nestjs/common';
import { DynamicModule } from './dynamic-modules/standard-config/dynamic-modules.module';

@Module({
  imports: [DynamicModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

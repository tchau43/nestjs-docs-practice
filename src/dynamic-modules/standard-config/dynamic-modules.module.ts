import { Module } from "@nestjs/common";
import { ConfigModule } from "./config.module";

@Module({
  imports: [
    ConfigModule.register({
      folder: './config/standard',
      isGlobal: true
    })
  ],
})
export class DynamicModule { }
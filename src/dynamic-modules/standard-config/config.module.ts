import { Module } from "@nestjs/common";
import { ConfigurableModuleClass } from "./config.module-definition";
import { ConfigService } from "./config.service";
import { StandardController } from "./config.controller";

@Module({
  providers: [ConfigService],
  // controllers: [StandardController],
  exports: [ConfigService]
})
export class ConfigModule extends ConfigurableModuleClass { }
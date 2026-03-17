import { DynamicModule, Module } from "@nestjs/common";
import { ConfigService } from "./config.service";
import { ConfigModuleOptions } from "./interfaces/config-options.interface";

@Module({})
export class ConfigModule {
  static register(option: ConfigModuleOptions): DynamicModule {
    return {
      module: ConfigModule,
      providers: [
        {
          provide: 'CONFIG_OPTIONS',
          useValue: option
        },
        ConfigService,
      ],
      exports: [ConfigModule]
    }
  }
}
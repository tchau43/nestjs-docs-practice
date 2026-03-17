import { Inject, Injectable } from "@nestjs/common";
import { MODULE_OPTIONS_TOKEN } from "./config.module-definition";
import type { ConfigModuleOptions } from "./interfaces/config-options.interface";

@Injectable()
export class ConfigService {
  constructor(@Inject(MODULE_OPTIONS_TOKEN) private options: ConfigModuleOptions) {
    console.log(`Standard Config (Builder): folder is ${options.folder}`);
  }
}
import { Inject, Injectable } from "@nestjs/common";
import type { ConfigModuleOptions } from "./interfaces/config-options.interface";

@Injectable()
export class ConfigService {
  constructor(@Inject('CONFIG_OPTIONS') private options: ConfigModuleOptions) {
    console.log(`Manual Config: loading from ${options.folder}`);
  }
}
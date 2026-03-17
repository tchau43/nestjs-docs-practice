// src/dynamic-modules/standard-config/config/standard.ts
import { Controller, Get } from '@nestjs/common';
import { ConfigService } from './config.service';

@Controller('standard') // Truy cập qua: http://localhost:3000/standard
export class StandardController {
  constructor(private readonly configService: ConfigService) { }

  @Get()
  getTest() {
    return {
      message: 'Controller Standard đang chạy!',
      // Chúng ta sẽ thêm một method getFolder() trong ConfigService sau
      folder: 'Xem log ở Terminal để thấy folder name',
    };
  }
}
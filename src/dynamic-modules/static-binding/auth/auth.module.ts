import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';

@Module({
    imports: [UsersModule], // Static binding: Auth depends on Users
    providers: [AuthService],
})
export class AuthModule { }
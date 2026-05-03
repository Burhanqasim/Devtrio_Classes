import { forwardRef, Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './providers/users.service';
import { AuthModule } from 'src/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity';
import { ConfigModule } from '@nestjs/config';
import { CreateUserProvider } from './providers/create_user.provider';
import { FindUserByEmailProvider } from './providers/find_user_by_email.provider';
import profileConfig from './config/profile.config';



@Module({
  controllers: [UsersController],
  providers: [UsersService, CreateUserProvider, FindUserByEmailProvider],
  exports: [UsersService],
  imports: [forwardRef(()=> AuthModule),
    TypeOrmModule.forFeature([User]),
    ConfigModule.forFeature(profileConfig),
  ],
  
})
export class UsersModule {}

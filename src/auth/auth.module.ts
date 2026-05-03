import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './provider/auth.service';
import { UsersModule } from 'src/users/users.module';
import { HashProvider } from './provider/hash.provider';
import { BcryptProvider } from './provider/bcrypt.provider';
import { SignInProvider } from './provider/sign_in.provider';
import { ConfigModule } from '@nestjs/config';
import jwtConfig from './config/jwt.config';




@Module({
  controllers: [AuthController],
  providers: [AuthService ,
    {
      provide: HashProvider,
      useClass: BcryptProvider
    },
    SignInProvider
  ],
  exports: [AuthService, HashProvider],
  imports: [
    forwardRef(()=> UsersModule),  
    ConfigModule.forFeature(jwtConfig),
  ],
})
export class AuthModule {}

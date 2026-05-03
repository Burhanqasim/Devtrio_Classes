import { forwardRef, Inject, Injectable, RequestTimeoutException, UnauthorizedException } from '@nestjs/common';
import { SignInDto } from '../dto/sign_in.dto';
import { UsersService } from 'src/users/providers/users.service';
import { HashProvider } from './hash.provider';
import jwtConfig from '../config/jwt.config';
import { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';



@Injectable()
export class SignInProvider {
    constructor(
        @Inject(forwardRef(()=> UsersService))
        private readonly usersService : UsersService,
        private readonly hashProvider: HashProvider,
        private readonly jwtService: JwtService,
        @Inject(jwtConfig.KEY) 
        private readonly jwtConfiguration : ConfigType<typeof jwtConfig>, 
        
    ){}
    
    async signin(signinDto :SignInDto)  {
        let user = await this.usersService.findOneUserByEmail(signinDto.email);
        let isEqual = false;
        try {
            isEqual = await this.hashProvider.comparePassword(signinDto.password , user.password);
        } catch (error) {
            throw new RequestTimeoutException(error)
        }
        if(!isEqual){
            throw new UnauthorizedException("Incorrect Email or Password");
        }

        const accessToken = await this.jwtService.signAsync({
            sub: user.id,
            email: signinDto.email,

        }, {
             audience: this.jwtConfiguration.audience,
             secret: this.jwtConfiguration.secret,
             issuer: this.jwtConfiguration.issuance,
             expiresIn: this.jwtConfiguration.accessTokenTTL
        })
        return {accessToken};
    }

}

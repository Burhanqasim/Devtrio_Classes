import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/providers/users.service';
import { SignInProvider } from './sign_in.provider';
import { User } from 'src/users/users.entity';
import { SignInDto } from '../dto/sign_in.dto';

@Injectable()
export class AuthService {
    
    constructor(
        @Inject(forwardRef(()=> UsersService)) 
        private readonly usersServices: UsersService,
        private readonly signinProvider: SignInProvider,
){}

    

    getTokenByEmail(email: string){
        const user  = this.usersServices.findOneUserByEmail(email);
        if(user)
            return "Sample Token"
        return "No Token"
    }

    isAuthenticated(id?: string){
        return !!id;
    }

    async signIn(signinDto: SignInDto){
        return await this.signinProvider.signin(signinDto);

    }
}

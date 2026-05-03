import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './provider/auth.service';
import { Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SignInDto } from './dto/sign_in.dto';



@Controller('auth')
@ApiTags("Auth")
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Get(":email?")
    getTokenByEmail(@Param("email") email: string){
        return this.authService.getTokenByEmail(email);
    }

    @Post(":sign-in")
    @HttpCode(200)
    public async signIn(@Body() signInDto: SignInDto){
        return this.authService.signIn(signInDto);
    }
}

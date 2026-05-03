import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { retry } from 'rxjs';
import { AuthService } from 'src/auth/provider/auth.service';
import { GetUserParamsDto } from '../dtos/getUserParams.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dtos/create_user.dto';
import { create } from 'domain';
import { ConfigService, ConfigType } from '@nestjs/config';
import profileConfig from '../config/profile.config';
import { CreateUserProvider } from './create_user.provider';
import { FindUserByEmailProvider } from './find_user_by_email.provider';



@Injectable()
export class UsersService {
    constructor(
        @Inject(forwardRef(()=> AuthService)) 
        private readonly authService: AuthService, 
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private readonly configService: ConfigService,
        @Inject()
        private readonly createUserProvider : CreateUserProvider,
        private readonly findUserByEmailProvider : FindUserByEmailProvider,
        @Inject(profileConfig.KEY) 
        private readonly profileConfigData: ConfigType<typeof profileConfig>, 
    ){}

    async createUser(createUserDto: CreateUserDto) {
        return this.createUserProvider.createUser(createUserDto);
    }

    findAll(getUserParamsDto: GetUserParamsDto, size: number, page: number) {
        const id:number = getUserParamsDto.id;
        const isAuth = this.authService.isAuthenticated(id.toString());
        console.log(this.configService.get("TEST_KEY"));
        console.log(this.profileConfigData.profile_key)
        if(!isAuth){
            return [];
        }
        return [
            {"id": 1, "name" : "Burhan", "email": "burhan@gmail.com"},
            {"id": 2, "name" : "Kamran", "email": "kamran@gmail.com"},
            {"id": 3, "name" : "Zafar" , "email": "zafar@gmail.com" },
        ]
    }

    async findUserById(id: number){
    return await this.userRepository.findOneBy({id});   
    }

    async findOneUserByEmail(email : string){
        return await this.findUserByEmailProvider.findByEmail(email);
    }
}

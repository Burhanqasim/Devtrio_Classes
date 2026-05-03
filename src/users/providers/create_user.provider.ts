import { BadRequestException, forwardRef, Inject, Injectable, RequestTimeoutException } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { HashProvider } from 'src/auth/provider/hash.provider';
import { Repository } from 'typeorm';
import { User } from '../users.entity';
import { CreateUserDto } from '../dtos/create_user.dto';


@Injectable()
export class CreateUserProvider {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @Inject(forwardRef(() => HashProvider))
    private readonly hashProvider: HashProvider,
  ) {}

  async createUser(createUserDto: CreateUserDto) {
    let userExist = undefined;
    try {
      userExist = await this.userRepository.findOne({
        where: { email: createUserDto.email },
      });
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request try later',
        {
          description: 'Error connecting to the database.',
        },
      );
    }

    if (userExist) {
      throw new BadRequestException('User with this email already exists.');
    }

    let newUser = this.userRepository.create({
      ...createUserDto,
      password: await this.hashProvider.hashPassword(createUserDto.password),
    });

    try {
      newUser: [] = await this.userRepository.save([newUser]);
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request try later',
        {
          description: 'Error connecting to the database.',
        },
      );
    }
    return newUser;
  }
}
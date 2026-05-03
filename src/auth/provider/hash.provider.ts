import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class HashProvider {
    abstract hashPassword(password: String) : Promise<String>;
    abstract comparePassword(password: String, encrypted: String) : Promise<boolean>;
}

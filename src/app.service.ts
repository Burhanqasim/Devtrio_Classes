import { Injectable } from '@nestjs/common';
import { stringify } from 'querystring';

@Injectable()
export class AppService {
  healthChecker():{status: string} {
    return {status: "Ok"};
  }
}

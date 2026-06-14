import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {

  async verifyPin(pin: string) {

    if(pin === "1234"){
      return {
        success:true
      };
    }

    return {
      success:false
    };
  }
}
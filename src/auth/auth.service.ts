import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { registerdto } from './dto/registerUser.dto';
import bcrypt from "bcrypt"

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
   async registerUser(registerUserDto: registerdto) {
    console.log('registerDto', registerUserDto);
    const saltrounds = 10;
    const hash = await bcrypt.hash(registerUserDto.password, saltrounds)







   const user = await this.userService.createUser({...registerUserDto,password:hash});
   console.log('user', user);
   
  }
}

import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { Registerdto } from './dto/registerUser.dto';
import bcrypt from "bcrypt"
import { JwtService } from '@nestjs/jwt';
import { Role } from 'src/user/user.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private jwtService: JwtService,
  ) {}

  async registerUser(registerUserDto: Registerdto) {
    console.log('registerDto', registerUserDto);
    const saltrounds = 10;
    const hash = await bcrypt.hash(registerUserDto.password, saltrounds);

    const user = await this.userService.createUser({
      ...registerUserDto,
      password: hash,
    });
    console.log('user', user);
    const payload = { sub: user._id ,  };

    const token = await this.jwtService.signAsync(payload);
    console.log(token);
    return { access_token: token };
  }
}

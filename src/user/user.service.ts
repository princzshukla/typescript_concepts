import { ConflictException, Injectable } from '@nestjs/common';
import { Registerdto } from 'src/auth/dto/registerUser.dto';
import { User } from './schema/User.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async createUser(registerUserDto: Registerdto) {
    try {
      return await this.userModel.create({
        fname: registerUserDto.fname,
        lname: registerUserDto.lname,
        email: registerUserDto.email,
        password: registerUserDto.password,
      });
    } catch (err: unknown) {
      console.log(err);
      const e = err as { code?: number };

      const DUPLICATE_KEY_CODE = 11000;

      if (e.code === DUPLICATE_KEY_CODE) {
        throw new ConflictException('email is already taken');
      }

      throw err;
    }
  }
  async getUserById(id:string){
    return await this.userModel.findOne({_id:id});

  }
}

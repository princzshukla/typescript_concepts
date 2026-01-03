import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Registerdto } from './dto/registerUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from '../user/user.service'
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly UserService: UserService,
  ) {}

  @Post('register')
  register(@Body() registerUserDto: Registerdto) {
    const token = this.authService.registerUser(registerUserDto);
    return token;
  }
  @Post('login')
  async login() {
    //to do for future
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    const User_id = req.user.sub
   
    const user = await this.UserService.getUserById(User_id)
    console.log(user)
   return {
    id:user?._id,
    fname:user?.fname,
    lname:user?.lname,
    email:user?.email,
   }
  }
}

import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { registerdto } from './dto/registerUser.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() registerUserDto : registerdto) {
    const result = this.authService.registerUser(registerUserDto);
    return result;
  }
}

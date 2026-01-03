import {IsString,IsEmail,isNotEmpty, IsNotEmpty} from 'class-validator';

export class Registerdto{
    @IsString()
    fname:string;
    @IsString()
    lname:string;
    @IsEmail()
    @IsNotEmpty()
    email:string;
    @IsString()
    password:string;

}
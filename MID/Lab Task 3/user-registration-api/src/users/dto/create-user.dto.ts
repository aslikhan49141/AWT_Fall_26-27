import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsEmail,
  Matches,
  IsInt,
  Min,
  Max,
  IsIn,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Full name is required' })
  @IsString()
  @MinLength(3, { message: 'Full name must be at least 3 characters long' })
  fullName: string;

  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  @IsNotEmpty({ message: 'Password is required' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/, {
    message:
      'Password must include uppercase, lowercase, number, and special character',
  })
  password: string;

  @IsNotEmpty({ message: 'Age is required' })
  @Type(() => Number)
  @IsInt({ message: 'Age must be an integer' })
  @Min(18, { message: 'Age must be from 18 to 60' })
  @Max(60, { message: 'Age must be from 18 to 60' })
  age: number;

  @IsNotEmpty({ message: 'Phone number is required' })
  @IsString()
  @Matches(/^01\d{9}$/, {
    message: 'Phone must be a string of exactly 11 digits beginning with 01',
  })
  phone: string;

  @IsNotEmpty({ message: 'Account type is required' })
  @IsString()
  @IsIn(['student', 'teacher'], {
    message: 'Account type must be either student or teacher',
  })
  accountType: string;

  @IsOptional()
  @IsString()
  @MinLength(10, {
    message: 'Address must be at least 10 characters if supplied',
  })
  address?: string;
}
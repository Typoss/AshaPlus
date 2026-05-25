import { IsEmail, IsNotEmpty, IsIn, MinLength, IsOptional, IsString, IsBoolean } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsEmail({}, { message: 'Please enter a valid email address' })
  email: string;

  @IsNotEmpty({ message: 'Role is required' })
  @IsIn(['ADMIN', 'DOCTOR', 'ASHA'], { message: 'Role must be ADMIN, DOCTOR, or ASHA' })
  role: 'ADMIN' | 'DOCTOR' | 'ASHA';

  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  @IsOptional()
  @IsString()
  village?: string;

  @IsOptional()
  @IsString()
  phcId?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

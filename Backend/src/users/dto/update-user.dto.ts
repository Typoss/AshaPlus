import { IsEmail, IsOptional, IsString, IsIn, MinLength, IsBoolean } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Please enter a valid email address' })
  email?: string;

  @IsOptional()
  @IsIn(['ADMIN', 'DOCTOR', 'ASHA'], { message: 'Role must be ADMIN, DOCTOR, or ASHA' })
  role?: 'ADMIN' | 'DOCTOR' | 'ASHA';

  @IsOptional()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password?: string;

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

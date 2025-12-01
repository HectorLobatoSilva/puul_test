import { IsString, IsEmail, IsEnum, IsOptional } from 'class-validator';
import { UserRole } from '../entities/user.entity';

import { PartialType } from '@nestjs/mapped-types';

export class CreateUserDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsEnum(UserRole)
    role: UserRole;
}

export class FilterUserDto extends PartialType(CreateUserDto) { }

import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';
import { IsOptional, IsArray, IsUUID, IsNumber } from 'class-validator';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
    @IsOptional()
    @IsArray()
    @IsUUID('4', { each: true })
    users?: string[];

    @IsOptional()
    @IsNumber()
    estimated_hours?: number;
}

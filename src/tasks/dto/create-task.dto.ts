import { IsString, IsNumber, IsDateString, IsEnum, IsOptional, IsArray, IsUUID } from 'class-validator';
import { TaskState } from '../entities/task.entity';

export class CreateTaskDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsNumber()
    estimated_hours: number;

    @IsOptional()
    @IsNumber()
    cost?: number;

    @IsDateString()
    due_date: string;

    @IsEnum(TaskState)
    state: TaskState;

    @IsOptional()
    @IsArray()
    @IsUUID('4', { each: true })
    assigned_users?: string[];
}

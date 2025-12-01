import { IsOptional, IsString, IsDateString, IsUUID, IsEnum } from 'class-validator';

export class FilterTaskDto {
    @IsOptional()
    @IsDateString()
    due_date?: string;

    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsUUID()
    assigned_user_id?: string;

    @IsOptional()
    @IsString()
    assigned_user_name?: string;

    @IsOptional()
    @IsString()
    assigned_user_email?: string;

    @IsOptional()
    @IsEnum(['asc', 'desc', "ASC", "DESC"])
    order?: 'asc' | 'desc' | "ASC" | "DESC";
}

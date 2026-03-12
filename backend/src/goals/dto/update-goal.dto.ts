import { IsDateString, IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { GoalPeriodDto } from './create-goal.dto';

export class UpdateGoalDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(GoalPeriodDto)
  period?: GoalPeriodDto;

  @IsOptional()
  @IsInt()
  @Min(0)
  progress?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  target?: number;

  @IsOptional()
  @IsDateString()
  targetDate?: string;
}
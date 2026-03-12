import { IsDateString, IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';

export enum GoalPeriodDto {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export class CreateGoalDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(GoalPeriodDto)
  period: GoalPeriodDto;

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

  @IsString()
  userId: string;
}
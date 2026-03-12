import { IsDateString, IsInt, IsString, Max, Min } from 'class-validator';

export class CreateJournalEntryDto {
  @IsString()
  content: string;

  @IsInt()
  @Min(1)
  @Max(5)
  mood: number;

  @IsDateString()
  date: string;

  @IsString()
  userId: string;
}
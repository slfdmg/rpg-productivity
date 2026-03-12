import { IsString } from 'class-validator';

export class ParseMessageDto {
  @IsString()
  message: string;

  @IsString()
  userId: string;
}
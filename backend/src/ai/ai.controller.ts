import { Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service';
import { ParseMessageDto } from './dto/parse-message.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse')
  parse(@Body() parseMessageDto: ParseMessageDto) {
    return this.aiService.parseUserMessage(
      parseMessageDto.message,
      parseMessageDto.userId,
    );
  }
}
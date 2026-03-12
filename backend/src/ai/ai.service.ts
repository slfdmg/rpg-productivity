import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  parseUserMessage(message: string) {
    return {
      message,
      completedTasks: [],
      newTasks: [],
      rescheduledTasks: [],
    };
  }
}
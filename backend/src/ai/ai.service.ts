import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import OpenAI from 'openai';

type ParsedTask = {
  title: string;
  description?: string | null;
};

type ParseResult = {
  completedTasks: ParsedTask[];
  newTasks: ParsedTask[];
  rescheduledTasks: ParsedTask[];
};

@Injectable()
export class AiService {
  private openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  constructor(private readonly prisma: PrismaService) {}

  private async parseWithOpenAI(message: string): Promise<ParseResult> {
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `
You extract productivity actions from user text.
Return only JSON with this exact shape:
{
  "completedTasks": [{"title":"string","description":"string|null"}],
  "newTasks": [{"title":"string","description":"string|null"}],
  "rescheduledTasks": [{"title":"string","description":"string|null"}]
}

Rules:
- completedTasks: things the user already did
- newTasks: things the user plans or needs to do
- rescheduledTasks: tasks explicitly moved/rescheduled
- do not invent extra fields
- keep titles short
- if description is unknown use null
          `.trim(),
        },
        {
          role: 'user',
          content: message,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? '{}';
    const parsed = JSON.parse(raw) as Partial<ParseResult>;

    return {
      completedTasks: Array.isArray(parsed.completedTasks) ? parsed.completedTasks : [],
      newTasks: Array.isArray(parsed.newTasks) ? parsed.newTasks : [],
      rescheduledTasks: Array.isArray(parsed.rescheduledTasks) ? parsed.rescheduledTasks : [],
    };
  }

  async parseUserMessage(message: string, userId: string) {
    const parsed = await this.parseWithOpenAI(message);

    const createdTasks = await Promise.all(
      parsed.newTasks.map((task) =>
        this.prisma.task.create({
          data: {
            title: task.title,
            description: task.description ?? undefined,
            userId,
          },
        }),
      ),
    );

    const existingUserTasks = await this.prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    const completedUpdated: any[] = [];

    for (const completedTask of parsed.completedTasks) {
      const match = existingUserTasks.find(
        (task) =>
          task.title.toLowerCase().trim() === completedTask.title.toLowerCase().trim(),
      );

      if (match && !match.completed) {
        const updated = await this.prisma.task.update({
          where: { id: match.id },
          data: {
            completed: true,
            completedAt: new Date(),
          },
        });

        await this.prisma.character.update({
          where: { userId },
          data: {
            xp: { increment: 10 },
          },
        });

        completedUpdated.push(updated);
      }
    }

    return {
      parsed,
      createdTasks,
      completedUpdated,
    };
  }
}
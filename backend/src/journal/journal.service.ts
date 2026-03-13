import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { AchievementsService } from '../achievements/achievements.service';

@Injectable()
export class JournalService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly achievementsService: AchievementsService,
  ) {}

  async create(userId: string, createJournalEntryDto: CreateJournalEntryDto) {
    const entry = await this.prisma.journalEntry.create({
      data: {
        ...createJournalEntryDto,
        date: new Date(createJournalEntryDto.date),
        userId,
      },
    });

    await this.achievementsService.unlockByTitle(
      userId,
      'Первая запись в дневнике',
    );

    return entry;
  }

  findAll(userId: string) {
    return this.prisma.journalEntry.findMany({
      where: { userId },
      orderBy: {
        date: 'desc',
      },
    });
  }

  findOne(id: string, userId: string) {
    return this.prisma.journalEntry.findFirst({
      where: { id, userId },
    });
  }

  remove(id: string, userId: string) {
    return this.prisma.journalEntry.deleteMany({
      where: { id, userId },
    });
  }
}
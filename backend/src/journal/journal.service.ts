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

  async create(createJournalEntryDto: CreateJournalEntryDto) {
    const entry = await this.prisma.journalEntry.create({
      data: {
        ...createJournalEntryDto,
        date: new Date(createJournalEntryDto.date),
      },
    });

    await this.achievementsService.unlockByTitle(
      createJournalEntryDto.userId,
      'Первая запись в дневнике',
    );

    return entry;
  }

  findAll() {
    return this.prisma.journalEntry.findMany({
      orderBy: {
        date: 'desc',
      },
    });
  }

  findOne(id: string) {
    return this.prisma.journalEntry.findUnique({
      where: { id },
    });
  }

  remove(id: string) {
    return this.prisma.journalEntry.delete({
      where: { id },
    });
  }
}
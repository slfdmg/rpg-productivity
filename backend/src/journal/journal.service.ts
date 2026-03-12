import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';

@Injectable()
export class JournalService {
  constructor(private readonly prisma: PrismaService) {}

  create(createJournalEntryDto: CreateJournalEntryDto) {
    return this.prisma.journalEntry.create({
      data: {
        ...createJournalEntryDto,
        date: new Date(createJournalEntryDto.date),
      },
    });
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
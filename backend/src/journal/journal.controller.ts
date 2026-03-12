import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { JournalService } from './journal.service';

@Controller('journal')
export class JournalController {
  constructor(private readonly journalService: JournalService) {}

  @Post()
  create(@Body() createJournalEntryDto: CreateJournalEntryDto) {
    return this.journalService.create(createJournalEntryDto);
  }

  @Get()
  findAll() {
    return this.journalService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.journalService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.journalService.remove(id);
  }
}
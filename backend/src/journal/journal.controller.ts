import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { JournalService } from './journal.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

type JwtUser = {
  sub: string;
  username: string;
  email: string;
};

@UseGuards(JwtAuthGuard)
@Controller('journal')
export class JournalController {
  constructor(private readonly journalService: JournalService) {}

  @Post()
  create(
    @CurrentUser() user: JwtUser,
    @Body() createJournalEntryDto: CreateJournalEntryDto,
  ) {
    return this.journalService.create(user.sub, createJournalEntryDto);
  }

  @Get()
  findAll(@CurrentUser() user: JwtUser) {
    return this.journalService.findAll(user.sub);
  }

  @Get(':id')
  findOne(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.journalService.findOne(id, user.sub);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.journalService.remove(id, user.sub);
  }
}
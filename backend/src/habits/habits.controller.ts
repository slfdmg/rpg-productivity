import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { CreateHabitDto } from './dto/create-habit.dto';
import { HabitsService } from './habits.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

type JwtUser = {
  sub: string;
  username: string;
  email: string;
};

@UseGuards(JwtAuthGuard)
@Controller('habits')
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  @Post()
  create(@CurrentUser() user: JwtUser, @Body() createHabitDto: CreateHabitDto) {
    return this.habitsService.create(user.sub, createHabitDto);
  }

  @Get()
  findAll(@CurrentUser() user: JwtUser) {
    return this.habitsService.findAll(user.sub);
  }

  @Get(':id')
  findOne(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.habitsService.findOne(id, user.sub);
  }

  @Patch(':id/complete')
  complete(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.habitsService.complete(id, user.sub);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.habitsService.remove(id, user.sub);
  }
}
import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CharacterService } from './character.service';

@Controller('character')
export class CharacterController {
  constructor(private readonly characterService: CharacterService) {}

  @Get()
  findAll() {
    return this.characterService.findAll();
  }

  @Get('user/:userId')
  findByUserId(@Param('userId') userId: string) {
    return this.characterService.findByUserId(userId);
  }

  @Post('user/:userId')
  createForUser(@Param('userId') userId: string) {
    return this.characterService.createForUser(userId);
  }

  @Patch('user/:userId/xp')
  addXp(@Param('userId') userId: string, @Body('amount') amount: number) {
    return this.characterService.addXp(userId, amount);
  }
}
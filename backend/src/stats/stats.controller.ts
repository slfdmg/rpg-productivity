import { Controller, Get, UseGuards } from '@nestjs/common';
import { StatsService } from './stats.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

type JwtUser = {
  sub: string;
  username: string;
  email: string;
};

@UseGuards(JwtAuthGuard)
@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('me')
  getMyProgress(@CurrentUser() user: JwtUser) {
    return this.statsService.getUserProgress(user.sub);
  }
}
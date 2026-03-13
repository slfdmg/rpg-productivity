import { Module } from '@nestjs/common';
import { HabitsController } from './habits.controller';
import { HabitsService } from './habits.service';
import { AchievementsModule } from '../achievements/achievements.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AchievementsModule, AuthModule],
  controllers: [HabitsController],
  providers: [HabitsService],
})
export class HabitsModule {}
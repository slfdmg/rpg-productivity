import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { TasksModule } from './tasks/tasks.module';
import { UsersModule } from './users/users.module';
import { HabitsModule } from './habits/habits.module';
import { JournalModule } from './journal/journal.module';
import { CharacterModule } from './character/character.module';
import { AuthModule } from './auth/auth.module';
import { AiModule } from './ai/ai.module';
import { AchievementsModule } from './achievements/achievements.module';
import { GoalsModule } from './goals/goals.module';
import { StatsModule } from './stats/stats.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    PrismaModule,
    TasksModule,
    UsersModule,
    HabitsModule,
    JournalModule,
    CharacterModule,
    AuthModule,
    AiModule,
    AchievementsModule,
    GoalsModule,
    StatsModule,
    HealthModule,
  ],
})
export class AppModule {}
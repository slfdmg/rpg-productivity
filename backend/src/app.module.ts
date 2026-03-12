import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { TasksModule } from './tasks/tasks.module';
import { UsersModule } from './users/users.module';
import { HabitsModule } from './habits/habits.module';
import { JournalModule } from './journal/journal.module';
import { CharacterModule } from './character/character.module';
import { AuthModule } from './auth/auth.module';
import { AiModule } from './ai/ai.module';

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
  ],
})
export class AppModule {}
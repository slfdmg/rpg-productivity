import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { TasksModule } from './tasks/tasks.module';
import { UsersModule } from './users/users.module';
import { HabitsModule } from './habits/habits.module';

@Module({
  imports: [
    PrismaModule,
    TasksModule,
    UsersModule,
    HabitsModule,
  ],
})
export class AppModule {}
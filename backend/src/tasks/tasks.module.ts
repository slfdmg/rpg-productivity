import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { AuthModule } from '../auth/auth.module';
import { AchievementsModule } from '../achievements/achievements.module';

@Module({
  imports: [AuthModule, AchievementsModule],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
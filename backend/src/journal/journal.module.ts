import { Module } from '@nestjs/common';
import { JournalController } from './journal.controller';
import { JournalService } from './journal.service';
import { AchievementsModule } from '../achievements/achievements.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AchievementsModule, AuthModule],
  controllers: [JournalController],
  providers: [JournalService],
})
export class JournalModule {}
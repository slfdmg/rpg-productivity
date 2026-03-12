import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  async getUserProgress(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        character: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const [
      totalTasks,
      completedTasks,
      totalHabits,
      totalJournalEntries,
      totalGoals,
      completedGoals,
      achievements,
      habits,
    ] = await Promise.all([
      this.prisma.task.count({
        where: { userId },
      }),
      this.prisma.task.count({
        where: { userId, completed: true },
      }),
      this.prisma.habit.count({
        where: { userId },
      }),
      this.prisma.journalEntry.count({
        where: { userId },
      }),
      this.prisma.goal.count({
        where: { userId },
      }),
      this.prisma.goal.count({
        where: {
          userId,
          progress: {
            gte: 100,
          },
        },
      }),
      this.prisma.userAchievement.findMany({
        where: { userId },
        include: {
          achievement: true,
        },
        orderBy: {
          unlockedAt: 'desc',
        },
      }),
      this.prisma.habit.findMany({
        where: { userId },
        orderBy: {
          streak: 'desc',
        },
      }),
    ]);

    const topHabit = habits[0] ?? null;
    const xp = user.character?.xp ?? 0;
    const level = user.character?.level ?? 1;

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        createdAt: user.createdAt,
      },
      character: {
        xp,
        level,
      },
      stats: {
        totalTasks,
        completedTasks,
        pendingTasks: totalTasks - completedTasks,
        totalHabits,
        totalJournalEntries,
        totalGoals,
        completedGoals,
        totalAchievements: achievements.length,
        topHabitStreak: topHabit?.streak ?? 0,
        topHabitName: topHabit?.name ?? null,
      },
      achievements,
    };
  }
}
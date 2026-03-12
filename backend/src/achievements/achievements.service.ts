import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AchievementsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.achievement.findMany({
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async unlock(userId: string, achievementId: string) {
    const existing = await this.prisma.userAchievement.findFirst({
      where: {
        userId,
        achievementId,
      },
    });

    if (existing) {
      return existing;
    }

    return this.prisma.userAchievement.create({
      data: {
        userId,
        achievementId,
      },
    });
  }

  async getUserAchievements(userId: string) {
    return this.prisma.userAchievement.findMany({
      where: { userId },
      include: {
        achievement: true,
      },
      orderBy: {
        unlockedAt: 'desc',
      },
    });
  }

  async ensureDefaultAchievements() {
    const defaults = [
      {
        title: 'Первая выполненная задача',
        description: 'Выполнить первую задачу',
      },
      {
        title: 'Первая привычка',
        description: 'Отметить первую привычку',
      },
      {
        title: 'Первая запись в дневнике',
        description: 'Создать первую запись в дневнике',
      },
      {
        title: '100 XP',
        description: 'Набрать 100 XP',
      },
      {
        title: '7 streak',
        description: 'Набрать streak 7 у привычки',
      },
    ];

    for (const item of defaults) {
      const exists = await this.prisma.achievement.findFirst({
        where: { title: item.title },
      });

      if (!exists) {
        await this.prisma.achievement.create({
          data: item,
        });
      }
    }
  }

  async unlockByTitle(userId: string, title: string) {
    const achievement = await this.prisma.achievement.findFirst({
      where: { title },
    });

    if (!achievement) {
      return null;
    }

    return this.unlock(userId, achievement.id);
  }
}
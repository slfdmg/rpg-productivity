import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHabitDto } from './dto/create-habit.dto';
import { AchievementsService } from '../achievements/achievements.service';

@Injectable()
export class HabitsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly achievementsService: AchievementsService,
  ) {}

  private calculateLevel(xp: number) {
    return Math.max(1, Math.floor(Math.sqrt(xp / 100)) + 1);
  }

  create(userId: string, createHabitDto: CreateHabitDto) {
    return this.prisma.habit.create({
      data: {
        ...createHabitDto,
        userId,
      },
    });
  }

  findAll(userId: string) {
    return this.prisma.habit.findMany({
      where: { userId },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string, userId: string) {
    return this.prisma.habit.findFirst({
      where: { id, userId },
    });
  }

  async complete(id: string, userId: string) {
    const habit = await this.prisma.habit.findFirst({
      where: { id, userId },
    });

    if (!habit) {
      throw new NotFoundException('Habit not found');
    }

    const now = new Date();

    const updatedHabit = await this.prisma.habit.update({
      where: { id },
      data: {
        streak: {
          increment: 1,
        },
        lastCompletedAt: now,
      },
    });

    const character = await this.prisma.character.findUnique({
      where: { userId },
    });

    if (character) {
      const newXp = character.xp + 5;
      const newLevel = this.calculateLevel(newXp);

      await this.prisma.character.update({
        where: { userId },
        data: {
          xp: newXp,
          level: newLevel,
        },
      });

      await this.achievementsService.unlockByTitle(
        userId,
        'Первая привычка',
      );

      if (updatedHabit.streak >= 7) {
        await this.achievementsService.unlockByTitle(userId, '7 streak');
      }

      if (newXp >= 100) {
        await this.achievementsService.unlockByTitle(userId, '100 XP');
      }
    }

    return updatedHabit;
  }

  remove(id: string, userId: string) {
    return this.prisma.habit.deleteMany({
      where: { id, userId },
    });
  }
}
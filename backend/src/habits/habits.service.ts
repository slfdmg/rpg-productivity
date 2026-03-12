import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHabitDto } from './dto/create-habit.dto';

@Injectable()
export class HabitsService {
  constructor(private readonly prisma: PrismaService) {}

  private calculateLevel(xp: number) {
    return Math.max(1, Math.floor(Math.sqrt(xp / 100)) + 1);
  }

  create(createHabitDto: CreateHabitDto) {
    return this.prisma.habit.create({
      data: createHabitDto,
    });
  }

  findAll() {
    return this.prisma.habit.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string) {
    return this.prisma.habit.findUnique({
      where: { id },
    });
  }

  async complete(id: string) {
    const habit = await this.prisma.habit.findUnique({
      where: { id },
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
      where: { userId: habit.userId },
    });

    if (character) {
      const newXp = character.xp + 5;
      const newLevel = this.calculateLevel(newXp);

      await this.prisma.character.update({
        where: { userId: habit.userId },
        data: {
          xp: newXp,
          level: newLevel,
        },
      });
    }

    return updatedHabit;
  }

  remove(id: string) {
    return this.prisma.habit.delete({
      where: { id },
    });
  }
}
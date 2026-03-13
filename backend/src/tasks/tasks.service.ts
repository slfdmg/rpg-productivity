import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { AchievementsService } from '../achievements/achievements.service';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly achievementsService: AchievementsService,
  ) {}

  private calculateLevel(xp: number) {
    return Math.max(1, Math.floor(Math.sqrt(xp / 100)) + 1);
  }

  create(userId: string, createTaskDto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        ...createTaskDto,
        userId,
      },
    });
  }

  findAll(userId: string) {
    return this.prisma.task.findMany({
      where: { userId },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string, userId: string) {
    return this.prisma.task.findFirst({
      where: { id, userId },
    });
  }

  update(id: string, userId: string, updateTaskDto: UpdateTaskDto) {
    return this.prisma.task.updateMany({
      where: { id, userId },
      data: updateTaskDto,
    });
  }

  async complete(id: string, userId: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (task.completed) {
      return task;
    }

    await this.prisma.task.update({
      where: { id },
      data: {
        completed: true,
        completedAt: new Date(),
      },
    });

    const character = await this.prisma.character.findUnique({
      where: { userId },
    });

    if (character) {
      const newXp = character.xp + 10;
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
        'Первая выполненная задача',
      );

      if (newXp >= 100) {
        await this.achievementsService.unlockByTitle(userId, '100 XP');
      }
    }

    return this.prisma.task.findUnique({
      where: { id },
    });
  }

  remove(id: string, userId: string) {
    return this.prisma.task.deleteMany({
      where: { id, userId },
    });
  }
}
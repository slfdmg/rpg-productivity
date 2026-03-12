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

  create(createTaskDto: CreateTaskDto) {
    return this.prisma.task.create({
      data: createTaskDto,
    });
  }

  findAll(userId?: string) {
    return this.prisma.task.findMany({
      where: userId ? { userId } : undefined,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string) {
    return this.prisma.task.findUnique({
      where: { id },
    });
  }

  update(id: string, updateTaskDto: UpdateTaskDto) {
    return this.prisma.task.update({
      where: { id },
      data: updateTaskDto,
    });
  }

  async complete(id: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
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
      where: { userId: task.userId },
    });

    if (character) {
      const newXp = character.xp + 10;
      const newLevel = this.calculateLevel(newXp);

      await this.prisma.character.update({
        where: { userId: task.userId },
        data: {
          xp: newXp,
          level: newLevel,
        },
      });

      await this.achievementsService.unlockByTitle(
        task.userId,
        'Первая выполненная задача',
      );

      if (newXp >= 100) {
        await this.achievementsService.unlockByTitle(task.userId, '100 XP');
      }
    }

    return this.prisma.task.findUnique({
      where: { id },
    });
  }

  remove(id: string) {
    return this.prisma.task.delete({
      where: { id },
    });
  }
}
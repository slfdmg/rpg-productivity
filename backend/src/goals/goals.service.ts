import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGoalDto } from './dto/create-goal.dto';
import { UpdateGoalDto } from './dto/update-goal.dto';

@Injectable()
export class GoalsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, createGoalDto: CreateGoalDto) {
    return this.prisma.goal.create({
      data: {
        ...createGoalDto,
        userId,
        targetDate: createGoalDto.targetDate
          ? new Date(createGoalDto.targetDate)
          : undefined,
      },
    });
  }

  findAll(userId: string) {
    return this.prisma.goal.findMany({
      where: { userId },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string, userId: string) {
    return this.prisma.goal.findFirst({
      where: { id, userId },
    });
  }

  update(id: string, userId: string, updateGoalDto: UpdateGoalDto) {
    return this.prisma.goal.updateMany({
      where: { id, userId },
      data: {
        ...updateGoalDto,
        targetDate: updateGoalDto.targetDate
          ? new Date(updateGoalDto.targetDate)
          : undefined,
      },
    });
  }

  remove(id: string, userId: string) {
    return this.prisma.goal.deleteMany({
      where: { id, userId },
    });
  }
}
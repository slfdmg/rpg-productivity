import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHabitDto } from './dto/create-habit.dto';

@Injectable()
export class HabitsService {
  constructor(private readonly prisma: PrismaService) {}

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

  remove(id: string) {
    return this.prisma.habit.delete({
      where: { id },
    });
  }
}
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CharacterService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.character.findMany({
      include: {
        user: true,
      },
    });
  }

  findByUserId(userId: string) {
    return this.prisma.character.findUnique({
      where: { userId },
      include: {
        user: true,
      },
    });
  }

  createForUser(userId: string) {
    return this.prisma.character.create({
      data: {
        userId,
      },
    });
  }

  addXp(userId: string, amount: number) {
    return this.prisma.character.update({
      where: { userId },
      data: {
        xp: {
          increment: amount,
        },
      },
    });
  }
}
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CharacterService {
  constructor(private readonly prisma: PrismaService) {}

  private calculateLevel(xp: number) {
    return Math.max(1, Math.floor(Math.sqrt(xp / 100)) + 1);
  }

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

  async addXp(userId: string, amount: number) {
    const character = await this.prisma.character.findUnique({
      where: { userId },
    });

    if (!character) {
      return null;
    }

    const newXp = character.xp + amount;
    const newLevel = this.calculateLevel(newXp);

    return this.prisma.character.update({
      where: { userId },
      data: {
        xp: newXp,
        level: newLevel,
      },
    });
  }
}
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingByEmail = await this.usersService.findByEmail(registerDto.email);
    if (existingByEmail) {
      throw new BadRequestException('Email already in use');
    }

    const existingByUsername = await this.usersService.findByUsername(registerDto.username);
    if (existingByUsername) {
      throw new BadRequestException('Username already in use');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    await this.prisma.character.create({
      data: {
        userId: user.id,
      },
    });

    const userWithCharacter = await this.prisma.user.findUnique({
      where: { id: user.id },
      include: {
        character: true,
      },
    });

    const payload = { sub: user.id, username: user.username, email: user.email };

    return {
      user: userWithCharacter,
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByUsername(loginDto.username);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(loginDto.password, user.password);

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, username: user.username, email: user.email };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user,
    };
  }
    async me(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        character: true,
      },
    });
  }
}
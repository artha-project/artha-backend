import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role, User } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        name: dto.name,
        phone: dto.phone,
        currentStatus: dto.currentStatus,
        state: dto.state,
        preferredLanguage: dto.preferredLanguage || 'english',
        role: dto.role??Role.USER, 
      },
    });

    const token = this.generateToken(user);

    return {
      user: this.sanitizeUser(user),
      token,
    };
  }


  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.generateToken(user);

    return {
      user: this.sanitizeUser(user),
      token,
    };
  }


  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        subscriptions: {
          where: { isActive: true },
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException();
    }

    return this.sanitizeUser(user);
  }


async getAllUsers() {
  const users = await this.prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return users.map((user) => this.sanitizeUser(user));
}


async getUsersOnly() {
  return this.prisma.user.findMany({
    where: { role: Role.USER },
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      role: true,
    },
  });
}

  
  private generateToken(user: User): string {
    const payload = {
      sub: user.id,
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    return this.jwtService.sign(payload);
  }


  private sanitizeUser(user: User) {
    const { password, ...sanitized } = user;
    return sanitized;
  }
async updateProfile(userId: string, updateData: Partial<RegisterDto>) {

  if (updateData.phone) {
    const existingPhone = await this.prisma.user.findFirst({
      where: {
        phone: updateData.phone,
        NOT: { id: userId },
      },
    });

    if (existingPhone) {
      throw new ConflictException('Phone already in use');
    }
  }

  const updatedUser = await this.prisma.user.update({
    where: { id: userId },
    data: {
      name: updateData.name,
      phone: updateData.phone,
      currentStatus: updateData.currentStatus,
      state: updateData.state,
      preferredLanguage: updateData.preferredLanguage,
    },
  });

  return this.sanitizeUser(updatedUser);

  
}

async deleteUser(userId: string) {

  const existingUser = await this.prisma.user.findUnique({
    where: { id: userId },
  });

  if (!existingUser) {
    throw new UnauthorizedException('User not found');
  }

  await this.prisma.user.delete({
    where: { id: userId },
  });

  return {
    message: 'User deleted successfully',
  };
}
}
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';

@Injectable()
export class ExamsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateExamDto) {
    return this.prisma.exam.create({
      data: dto,
    });
  }

  findAll() {
    return this.prisma.exam.findMany();
  }

  async findOne(id: string) {
    const exam = await this.prisma.exam.findUnique({
      where: { id },
      include: {
        subjects: true,
        tests: true,
      },
    });

    if (!exam) {
      throw new NotFoundException('Exam not found');
    }

    return exam;
  }

  async update(id: string, dto: UpdateExamDto) {
    const existingExam = await this.prisma.exam.findUnique({
      where: { id },
    });

    if (!existingExam) {
      throw new NotFoundException('Exam not found');
    }

    return this.prisma.exam.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    const existingExam = await this.prisma.exam.findUnique({
      where: { id },
    });

    if (!existingExam) {
      throw new NotFoundException('Exam not found');
    }

    return this.prisma.exam.delete({
      where: { id },
    });
  }
}
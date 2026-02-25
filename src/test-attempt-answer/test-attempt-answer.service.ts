import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAnswerDto } from './dto/testAttemptAnswer.ddto';

@Injectable()
export class TestAttemptAnswerService {
  constructor(private prisma: PrismaService) { }

  async submitAnswer(dto: CreateAnswerDto) {
    const question = await this.prisma.question.findUnique({
      where: { id: dto.questionId },
    });

    if (!question) {
      throw new Error('Question not found');
    }

    const isCorrect = dto.selectedAnswer === question.correctAnswer;

    return this.prisma.testAttemptAnswer.upsert({
      where: {
        attemptId_questionId: {
          attemptId: dto.attemptId,
          questionId: dto.questionId,
        },
      },
      update: {
        selectedAnswer: dto.selectedAnswer,
        isCorrect,
      },
      create: {
        attemptId: dto.attemptId,
        questionId: dto.questionId,
        selectedAnswer: dto.selectedAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation,
      },
    });
  }

  async updateAnswer(attemptId: string, questionId: string, data: { selectedAnswer: string }) {
    const question = await this.prisma.question.findUnique({
      where: { id: questionId },
    });

    if (!question) throw new NotFoundException('Question not found');

    const isCorrect = data.selectedAnswer === question.correctAnswer;

    return this.prisma.testAttemptAnswer.update({
      where: {
        attemptId_questionId: { attemptId, questionId },
      },
      data: {
        selectedAnswer: data.selectedAnswer,
        isCorrect,
      },
    });
  }

  async getAnswers(attemptId: string) {
    return this.prisma.testAttemptAnswer.findMany({
      where: { attemptId },
      include: { question: true },
    });
  }

  async deleteAnswer(attemptId: string, questionId: string) {
    return this.prisma.testAttemptAnswer.delete({
      where: {
        attemptId_questionId: {
          attemptId,
          questionId,
        },
      },
    });
  }
}
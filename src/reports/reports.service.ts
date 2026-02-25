import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async generateReports(attemptId: string) {
    const attempt = await this.prisma.testAttempt.findUnique({
      where: { id: attemptId },
      include: {
        user: true,
        test: {
          include: {
            exam: { include: { subjects: true } },
          },
        },
        answers: true,
      },
    });

    if (!attempt) throw new Error('Attempt not found');

    const totalQuestions = attempt.answers.length;
    const correctAnswers = attempt.answers.filter(a => a.isCorrect).length;
    const wrongAnswers = attempt.answers.filter(a => !a.isCorrect).length;
    const attemptedQuestions = attempt.answers.filter(a => a.selectedAnswer !== null).length;

    const marksObtained = correctAnswers * 1;
    const totalMarks = totalQuestions * 1;

    const testReport = await this.prisma.testReport.create({
      data: {
        attemptId: attempt.id,
        userId: attempt.userId,
        testId: attempt.testId,

        totalQuestions,
        attemptedQuestions,
        correctAnswers,
        wrongAnswers,

        totalMarks,
        marksObtained,
      },
    });

    await this.generateSubjectReports(attempt);

    return testReport;
  }

  async generateSubjectReports(attempt: any) {
    const subjects = attempt.test.exam.subjects;

    for (const subject of subjects) {
      const questions = await this.prisma.question.findMany({
        where: { syllabus: { subjectId: subject.id } },
        select: { id: true },
      });

      const questionIds = questions.map(q => q.id);

      const answers = attempt.answers.filter(a =>
        questionIds.includes(a.questionId),
      );

      if (!answers.length) continue;

      const totalQuestions = answers.length;
      const correctAnswers = answers.filter(a => a.isCorrect).length;
      const wrongAnswers = answers.filter(a => !a.isCorrect).length;
      const attemptedQuestions = answers.filter(a => a.selectedAnswer !== null).length;
      const skippedAnswers = totalQuestions - attemptedQuestions;

      const marksObtained = correctAnswers * 1;

      await this.prisma.subjectReport.create({
        data: {
           attempt: { connect: { id: attempt.id } },
    subject: { connect: { id: subject.id } },

          totalQuestions,
          attemptedQuestions,
          correctAnswers,
          wrongAnswers,
          skippedAnswers,

          marksObtained,
        },
      });
    }
  }
}
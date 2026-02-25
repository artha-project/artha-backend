import { Controller, Post, Get, Param } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { PrismaService } from '../prisma/prisma.service';

@Controller('reports')
export class ReportsController {
  constructor(
    private reportsService: ReportsService,
    private prisma: PrismaService,
  ) {}

  @Post('generate/:attemptId')
  async generateReports(@Param('attemptId') attemptId: string) {
    return this.reportsService.generateReports(attemptId);
  }

  @Get('test-report/:attemptId')
  async getTestReport(@Param('attemptId') attemptId: string) {
    return this.prisma.testReport.findMany({
      where: { attemptId },
    });
  }

  @Get('subject-reports/:attemptId')
  async getSubjectReports(@Param('attemptId') attemptId: string) {
    return this.prisma.subjectReport.findMany({
      where: { attemptId },
      include: {
        subject: true,
      },
    });
  }
}
import { Module } from '@nestjs/common';
import { TestAttemptAnswerService } from './test-attempt-answer.service';
import { TestAttemptAnswerController } from './test-attempt-answer.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [TestAttemptAnswerService,PrismaService],
  controllers: [TestAttemptAnswerController]
})
export class TestAttemptAnswerModule {}

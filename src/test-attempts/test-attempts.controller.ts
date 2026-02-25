import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { TestAttemptsService } from './test-attempts.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { Role } from '@prisma/client';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@Controller('test-attempts')
@UseGuards(JwtAuthGuard)
export class TestAttemptsController {
  constructor(private readonly service: TestAttemptsService) {}


 @Post('start')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('USER')
start(
  @Req() req: any,
  @Body() body: { testId: string },
) {
  return this.service.startTest(req.user.userId, body.testId);
}
  @Post(':attemptId/answer')
  submit(
    @Param('attemptId') attemptId: string,
    @Body() body: { questionId: string; selectedAnswer: string },
  ) {
    return this.service.submitAnswer(
      attemptId,
      body.questionId,
      body.selectedAnswer,
    );
  }

  @Post(':attemptId/finish')
  finish(@Param('attemptId') attemptId: string) {
    return this.service.finishTest(attemptId);
  }

  @Get(':attemptId/report')
  report(@Param('attemptId') attemptId: string) {
    return this.service.getReport(attemptId);
  }
}
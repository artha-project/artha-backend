import { Controller, Post, Get, Delete, Body, Param, Put } from '@nestjs/common';
import { TestAttemptAnswerService } from './test-attempt-answer.service';
import { CreateAnswerDto } from './dto/testAttemptAnswer.ddto';

@Controller('test-attempt-answers')
export class TestAttemptAnswerController {
  constructor(private readonly service: TestAttemptAnswerService) { }

  @Post()
  submit(@Body() dto: CreateAnswerDto) {
    return this.service.submitAnswer(dto);
  }

  @Get(':attemptId')
  get(@Param('attemptId') attemptId: string) {
    return this.service.getAnswers(attemptId);
  }

  @Delete(':attemptId/:questionId')
  delete(
    @Param('attemptId') attemptId: string,
    @Param('questionId') questionId: string,
  ) {
    return this.service.deleteAnswer(attemptId, questionId);
  }

  @Put(':attemptId/:questionId')
  update(
    @Param('attemptId') attemptId: string,
    @Param('questionId') questionId: string,
    @Body() body: { selectedAnswer: string },
  ) {
    return this.service.updateAnswer(attemptId, questionId, body);
  }
}

import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { TestQuestionsService } from './test-questions.service';
import { CreateTestQuestionDto } from './dto/create-test-question.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@Controller('test-questions')
export class TestQuestionsController {
  constructor(private readonly service: TestQuestionsService) {}

 @Post()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
addQuestion(@Body() dto: CreateTestQuestionDto) {
  return this.service.addQuestion(dto.testId, dto.questionId);
}

  @Get(':testId')
  getQuestions(@Param('testId') testId: string) {
    return this.service.getQuestionsByTest(testId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':testId/:questionId')
  removeQuestion(
    @Param('testId') testId: string,
    @Param('questionId') questionId: string,
  ) {
    return this.service.removeQuestion(testId, questionId);
  }
}
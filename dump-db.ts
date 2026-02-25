import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';

const prisma = new PrismaClient();

async function main() {
    const data: any = {};

    data.tests = await prisma.test.findMany({
        select: { id: true, name: true, examId: true }
    });

    data.questions = await prisma.question.findMany({
        select: {
            id: true,
            question: true,
            syllabusId: true,
            syllabus: {
                select: {
                    id: true,
                    chapterName: true,
                    subjectId: true,
                    subject: {
                        select: {
                            id: true,
                            subjectName: true,
                            examId: true
                        }
                    }
                }
            }
        }
    });

    data.testQuestions = await prisma.testQuestion.findMany({
        select: { testId: true, questionId: true }
    });

    fs.writeFileSync('db-dump.json', JSON.stringify(data, null, 2));
    console.log('Data dumped to db-dump.json');
}

main().catch(console.error).finally(() => prisma.$disconnect());

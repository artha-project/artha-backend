import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    const ts = await prisma.test.findMany({ select: { id: true, name: true, examId: true } });
    const qs = await prisma.question.findMany({ include: { syllabus: { include: { subject: true } } } });
    const tq = await prisma.testQuestion.findMany({ select: { testId: true, questionId: true } });

    console.log('T:' + JSON.stringify(ts.map(t => ({ id: t.id, n: t.name, e: t.examId }))));
    console.log('Q:' + JSON.stringify(qs.map(q => ({ id: q.id, e: q.syllabus.subject.examId }))));
    console.log('TQ:' + JSON.stringify(tq));
}
main().catch(console.error).finally(() => prisma.$disconnect());

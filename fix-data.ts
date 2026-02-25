import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('--- Fixing Data Mismatch (Re-run) ---');

    const targetTest = await prisma.test.findFirst({
        where: { name: { contains: 'SSC CGL' } }
    });

    if (!targetTest) {
        console.log('No SSC CGL test found.');
        return;
    }

    const targetExamId = targetTest.examId;
    console.log(`Target Exam ID: ${targetExamId}`);

    const updateResult = await prisma.subject.updateMany({
        data: { examId: targetExamId }
    });

    console.log(`Updated ${updateResult.count} subjects.`);

    const verifiedSubject = await prisma.subject.findFirst();
    console.log(`Verified Subject Exam ID: ${verifiedSubject?.examId}`);
}

main().catch(console.error).finally(() => prisma.$disconnect());

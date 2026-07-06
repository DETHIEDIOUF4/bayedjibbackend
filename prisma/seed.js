import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../lib/password.js';
import { courses } from '../data/coursesSenegal.js';
import { attachWolof } from '../data/coursesWolof.js';
import { tests } from '../data/testsSenegal.js';

const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Seed Neon PostgreSQL...');

  await prisma.testResult.deleteMany();
  await prisma.courseCompletion.deleteMany();
  await prisma.user.deleteMany();
  await prisma.test.deleteMany();
  await prisma.course.deleteMany();

  await prisma.user.create({
    data: {
      name: 'Admin BAYE DJIB',
      phone: '+221770000000',
      email: 'admin@autoecole.sn',
      password: await hashPassword('admin123'),
      role: 'ADMIN',
    },
  });

  await prisma.user.create({
    data: {
      name: 'Amadou Diallo',
      phone: '+221771111111',
      email: 'eleve@test.sn',
      password: await hashPassword('test123'),
      role: 'STUDENT',
    },
  });

  for (const course of attachWolof(courses)) {
    await prisma.course.create({
      data: {
        title: course.title,
        description: course.description,
        category: course.category,
        order: course.order,
        duration: course.duration,
        content: course.content,
        contentWolof: course.contentWolof || '',
        titleWolof: course.titleWolof || '',
        descriptionWolof: course.descriptionWolof || '',
        signCodes: course.signCodes || [],
      },
    });
  }

  for (const test of tests) {
    await prisma.test.create({
      data: {
        title: test.title,
        description: test.description,
        category: test.category,
        timeLimit: test.timeLimit,
        passingScore: test.passingScore,
        questions: test.questions,
      },
    });
  }

  console.log('✅ Seed terminé');
  console.log('   Admin: +221770000000 / admin123');
  console.log('   Élève: +221771111111 / test123');
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

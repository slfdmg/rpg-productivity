import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      username: 'testuser',
      password: '123456',
    },
  });

  await prisma.character.create({
    data: {
      userId: user.id,
    },
  });

  await prisma.task.createMany({
    data: [
      {
        title: 'Сходить в зал',
        description: 'Тренировка',
        userId: user.id,
      },
      {
        title: 'Почитать книгу',
        description: '20 минут чтения',
        userId: user.id,
      },
    ],
  });

  await prisma.habit.createMany({
    data: [
      {
        name: 'Тренировка',
        userId: user.id,
      },
      {
        name: 'Чтение',
        userId: user.id,
      },
    ],
  });

  await prisma.journalEntry.create({
    data: {
      content: 'Начал пользоваться RPG-ежедневником',
      mood: 4,
      date: new Date(),
      userId: user.id,
    },
  });

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
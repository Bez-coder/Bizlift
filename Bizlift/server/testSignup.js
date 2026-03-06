const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

(async () => {
  const prisma = new PrismaClient();
  try {
    const hashed = await bcrypt.hash('password123', 10);
    const user = await prisma.user.create({ data: { name: 'CLI Test', email: 'cli-test@example.com', password: hashed } });
    console.log('Created user', user);
  } catch (e) {
    console.error('Error creating user', e);
  } finally {
    await prisma.$disconnect();
  }
})();

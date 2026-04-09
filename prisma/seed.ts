import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  try {
    // Check if admin exists to avoid duplication
    const adminExists = await prisma.adminUser.findUnique({
      where: { email: 'admin@hellopizza.com' },
    });

    if (!adminExists) {
      console.log('Creating admin user...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await prisma.adminUser.create({
        data: {
          name: 'Admin',
          email: 'admin@hellopizza.com',
          password: hashedPassword,
          role: 'ADMIN',
        },
      });
      console.log('Admin user created.');
    } else {
      console.log('Admin user already exists.');
    }

    // You can add more seed data here (categories, menu items, etc.)
    console.log('Seeding completed successfully.');
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();

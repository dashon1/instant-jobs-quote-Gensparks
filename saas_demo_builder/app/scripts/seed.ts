import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Seed test user
  const hashedPassword = await bcrypt.hash('johndoe123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      name: 'John Doe',
      password: hashedPassword,
    },
  });

  console.log('User seeded:', user.email);

  // Seed sample demo: Project Management Dashboard
  const existingDemo = await prisma.demo.findFirst({
    where: { userId: user.id, title: 'Project Management Dashboard Tour' },
  });

  if (!existingDemo) {
    const demo = await prisma.demo.create({
      data: {
        title: 'Project Management Dashboard Tour',
        description: 'An interactive walkthrough of the key features in our project management dashboard, covering task management, team collaboration, and progress tracking.',
        primaryColor: '#6366F1',
        isPublished: true,
        userId: user.id,
        steps: {
          create: [
            {
              order: 0,
              title: 'Dashboard Overview',
              content: 'Welcome to your project management hub! Here you can see a quick summary of tasks, projects, and team activity at a glance.',
              targetX: 30,
              targetY: 60,
              targetW: 600,
              targetH: 50,
            },
            {
              order: 1,
              title: 'Task Counter',
              content: 'Track your open tasks across all projects. This counter updates in real-time as tasks are created, completed, or reassigned.',
              targetX: 30,
              targetY: 120,
              targetW: 180,
              targetH: 70,
            },
            {
              order: 2,
              title: 'Project Overview',
              content: 'See how many active projects you\'re managing. Click to drill down into individual project boards and timelines.',
              targetX: 215,
              targetY: 120,
              targetW: 180,
              targetH: 70,
            },
            {
              order: 3,
              title: 'Recent Activity Feed',
              content: 'Stay updated with the latest changes across your workspace. See completed tasks, new assignments, and team updates.',
              targetX: 30,
              targetY: 215,
              targetW: 280,
              targetH: 130,
            },
            {
              order: 4,
              title: 'Quick Actions',
              content: 'Create new tasks, start projects, or invite team members with a single click. These shortcuts save time on common workflows.',
              targetX: 320,
              targetY: 215,
              targetW: 280,
              targetH: 130,
            },
            {
              order: 5,
              title: 'Weekly Timeline',
              content: 'Visualize your team\'s workload distribution across the week. Color-coded bars show progress against capacity for better resource planning.',
              targetX: 30,
              targetY: 360,
              targetW: 580,
              targetH: 120,
            },
          ],
        },
      },
    });

    console.log('Sample demo created:', demo.title);

    // Add some sample analytics
    const analyticsData = [
      { demoId: demo.id, eventType: 'view', stepIndex: 0, visitorId: 'visitor1' },
      { demoId: demo.id, eventType: 'view', stepIndex: 0, visitorId: 'visitor2' },
      { demoId: demo.id, eventType: 'view', stepIndex: 0, visitorId: 'visitor3' },
      { demoId: demo.id, eventType: 'step_view', stepIndex: 1, visitorId: 'visitor1' },
      { demoId: demo.id, eventType: 'step_view', stepIndex: 2, visitorId: 'visitor1' },
      { demoId: demo.id, eventType: 'step_view', stepIndex: 3, visitorId: 'visitor2' },
      { demoId: demo.id, eventType: 'complete', stepIndex: 5, visitorId: 'visitor1' },
      { demoId: demo.id, eventType: 'complete', stepIndex: 5, visitorId: 'visitor2' },
    ];

    for (const a of analyticsData) {
      await prisma.demoAnalytic.create({ data: a });
    }

    console.log('Sample analytics seeded');
  } else {
    console.log('Sample demo already exists, skipping');
  }

  console.log('Seed complete!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

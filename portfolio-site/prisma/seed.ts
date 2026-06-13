import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Hash password for admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);

  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@portfolio.com' },
    update: {},
    create: {
      email: 'admin@portfolio.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
      profile: {
        create: {
          fullName: 'أحمد محمد',
          title: 'Full-Stack Developer',
          bio: 'مطور برمجيات متكامل الشغف بخبرة تزيد عن 5 سنوات في بناء تطبيقات الويب الحديثة. متخصص في React و Next.js وقواعد البيانات.',
          location: 'الرياض، المملكة العربية السعودية',
          phone: '+966 50 123 4567',
          website: 'https://example.com',
          socialLinks: {
            create: [
              { platform: 'github', url: 'https://github.com', order: 1 },
              { platform: 'linkedin', url: 'https://linkedin.com', order: 2 },
              { platform: 'twitter', url: 'https://twitter.com', order: 3 },
            ],
          },
        },
      },
    },
    include: { profile: true },
  });

  console.log('✅ Admin user created:', adminUser.email);

  // Create sample projects
  const projects = [
    {
      title: 'منصة التجارة الإلكترونية',
      slug: 'ecommerce-platform',
      shortDesc: 'منصة تجارة إلكترونية متكاملة مع لوحة تحكم ونظام دفع',
      description: 'مشروع منصة تجارة إلكترونية شاملة تم تطويرها باستخدام أحدث التقنيات. تتضمن المنصة واجهة مستخدم تفاعلية، لوحة تحكم للإدارة، نظام إدارة منتجات، عربة تسوق، وبوابة دفع إلكتروني.',
      features: '• تصميم متجاوب يعمل على جميع الأجهزة\n• لوحة تحكم شاملة للإدارة\n• نظام إدارة المنتجات والفئات\n• عربة تسوق ديناميكية\n• بوابة دفع إلكتروني آمنة\n• نظام تقييم ومراجعات\n• تتبع الطلبات والشحن',
      challenges: 'كان التحدي الرئيسي هو تحقيق أداء عالي مع عدد كبير من المنتجات، وتم حل ذلك باستخدام تقنيات التخزين المؤقت وتحسين الاستعلامات.',
      lessons: 'تعلمت أهمية التخطيط الجيد لقاعدة البيانات وأثره على الأداء،以及如何 تحسين تجربة المستخدم من خلال التحميل التدريجي.',
      techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      status: 'PUBLISHED',
      isFeatured: true,
      order: 1,
    },
    {
      title: 'تطبيق إدارة المهام',
      slug: 'task-management-app',
      shortDesc: 'تطبيق لإدارة المهام والفرق مع ميزات متقدمة',
      description: 'تطبيق متكامل لإدارة المهام والمشاريع يسمح للفرق بالتعاون بفعالية. يتضمن ميزات مثل لوحات كانبان، تتبع الوقت، وإعداد التقارير.',
      features: '• لوحات كانبان مرنة\n• تعيين المهام لأعضاء الفريق\n• تتبع الوقت والإنتاجية\n• تقارير وتحليلات\n• إشعارات فورية\n• تكامل مع أدوات أخرى',
      challenges: 'تحدي المزامنة الفورية بين المستخدمين المتعددين، تم حله باستخدام WebSockets.',
      lessons: 'أهمية التواصل الفوري في تطبيقات التعاون وكيفية إدارة الحالة المعقدة.',
      techStack: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Redux'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      status: 'PUBLISHED',
      isFeatured: false,
      order: 2,
    },
    {
      title: 'نظام حجز المواعيد',
      slug: 'appointment-booking-system',
      shortDesc: 'نظام حجز مواعيد ذكي للشركات والعيادات',
      description: 'نظام متقدم لحجز المواعيد يتيح للعملاء تحديد مواعيدهم بسهولة ويوفر للشركات أدوات إدارة شاملة.',
      features: '• واجهة حجز سهلة الاستخدام\n• تقويم تفاعلي\n• إشعارات SMS و Email\n• إدارة متعددة الفروع\n• تقارير مفصلة\n• تكامل مع Google Calendar',
      challenges: 'التعامل مع المناطق الزمنية المختلفة، تم حله باستخدام مكتبات متخصصة.',
      lessons: 'أهمية اختبار النظام مع سيناريوهات استخدام واقعية ومعقدة.',
      techStack: ['Vue.js', 'Express', 'MySQL', 'Twilio', 'Chart.js'],
      githubUrl: 'https://github.com',
      status: 'PUBLISHED',
      isFeatured: true,
      order: 3,
    },
  ];

  for (const project of projects) {
    const created = await prisma.project.create({
      data: {
        ...project,
        images: {
          create: [
            { url: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800', caption: 'صورة رئيسية', order: 0 },
            { url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800', caption: 'واجهة المستخدم', order: 1 },
          ],
        },
      },
    });
    console.log('✅ Project created:', created.title);
  }

  // Create sample certificates
  const certificates = [
    {
      title: 'شهادة مطور React المحترف',
      issuer: 'Meta',
      issueDate: new Date('2024-01-15'),
      credentialUrl: 'https://coursera.org/verify',
      image: 'https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=400',
      order: 1,
    },
    {
      title: 'شهادة AWS Solutions Architect',
      issuer: 'Amazon Web Services',
      issueDate: new Date('2023-06-20'),
      credentialUrl: 'https://aws.amazon.com/verification',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
      order: 2,
    },
    {
      title: 'شهادة Full-Stack Developer',
      issuer: 'freeCodeCamp',
      issueDate: new Date('2023-03-10'),
      credentialUrl: 'https://freecodecamp.org/certification',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
      order: 3,
    },
  ];

  for (const cert of certificates) {
    const created = await prisma.certificate.create({ data: cert });
    console.log('✅ Certificate created:', created.title);
  }

  // Create sample skills
  const skills = [
    { name: 'React / Next.js', category: 'FRONTEND', level: 95, order: 1 },
    { name: 'TypeScript', category: 'FRONTEND', level: 90, order: 2 },
    { name: 'Tailwind CSS', category: 'FRONTEND', level: 92, order: 3 },
    { name: 'Node.js', category: 'BACKEND', level: 88, order: 4 },
    { name: 'Python', category: 'BACKEND', level: 85, order: 5 },
    { name: 'PostgreSQL', category: 'DATABASE', level: 87, order: 6 },
    { name: 'MongoDB', category: 'DATABASE', level: 82, order: 7 },
    { name: 'Git / GitHub', category: 'TOOLS', level: 93, order: 8 },
    { name: 'Docker', category: 'TOOLS', level: 80, order: 9 },
    { name: 'AWS', category: 'TOOLS', level: 78, order: 10 },
    { name: 'القيادة', category: 'SOFT_SKILLS', level: 85, order: 11 },
    { name: 'التواصل', category: 'SOFT_SKILLS', level: 90, order: 12 },
    { name: 'حل المشكلات', category: 'SOFT_SKILLS', level: 92, order: 13 },
  ];

  for (const skill of skills) {
    const created = await prisma.skill.create({ data: skill });
    console.log('✅ Skill created:', created.name);
  }

  // Create sample experiences
  const experiences = [
    {
      title: 'مطور واجهات أول',
      company: 'شركة التقنية المتقدمة',
      location: 'الرياض، السعودية',
      startDate: new Date('2022-01-01'),
      current: true,
      description: 'قيادة فريق تطوير الواجهات الأمامية، تطوير تطبيقات ويب معقدة باستخدام React و Next.js، تحسين الأداء وتجربة المستخدم.',
      type: 'WORK',
      order: 1,
    },
    {
      title: 'مطور Full-Stack',
      company: 'شركة الابتكار الرقمي',
      location: 'دبي، الإمارات',
      startDate: new Date('2020-03-01'),
      endDate: new Date('2021-12-31'),
      description: 'تطوير وصيانة تطبيقات الويب الكاملة، العمل مع قواعد البيانات و APIs، التعاون مع فرق التصميم والمنتج.',
      type: 'WORK',
      order: 2,
    },
    {
      title: 'متدرب تطوير برمجيات',
      company: 'شركة الحلول الذكية',
      location: 'القاهرة، مصر',
      startDate: new Date('2019-06-01'),
      endDate: new Date('2019-12-31'),
      description: 'التدريب على تطوير تطبيقات الويب، المشاركة في مشاريع حقيقية، تعلم أفضل الممارسات في كتابة الكود.',
      type: 'INTERNSHIP',
      order: 3,
    },
  ];

  for (const exp of experiences) {
    const created = await prisma.experience.create({ data: exp });
    console.log('✅ Experience created:', created.title);
  }

  // Create sample education
  const educations = [
    {
      institution: 'جامعة الملك سعود',
      degree: 'بكالوريوس',
      field: 'علوم الحاسب',
      location: 'الرياض، السعودية',
      startDate: new Date('2016-09-01'),
      endDate: new Date('2020-06-30'),
      gpa: '4.5/5.0',
      achievements: 'خريج الشرف، مشروع التخرج المتميز في الذكاء الاصطناعي',
      order: 1,
    },
  ];

  for (const edu of educations) {
    const created = await prisma.education.create({ data: edu });
    console.log('✅ Education created:', created.institution);
  }

  // Create site settings
  const settings = [
    { key: 'site_title', value: 'ملفي الشخصي - أحمد محمد', description: 'عنوان الموقع' },
    { key: 'site_description', value: 'مطور Full-Stack محترف متخصص في بناء تطبيقات الويب الحديثة', description: 'وصف الموقع' },
    { key: 'site_keywords', value: 'مطور, full-stack, react, next.js, portfolio', description: 'الكلمات المفتاحية' },
    { key: 'og_image', value: '/og-image.png', description: 'صورة Open Graph' },
    { key: 'show_projects', value: 'true', description: 'إظهار قسم المشاريع' },
    { key: 'show_certificates', value: 'true', description: 'إظهار قسم الشهادات' },
    { key: 'show_skills', value: 'true', description: 'إظهار قسم المهارات' },
    { key: 'show_experience', value: 'true', description: 'إظهار قسم الخبرات' },
    { key: 'show_education', value: 'true', description: 'إظهار قسم التعليم' },
    { key: 'show_contact', value: 'true', description: 'إظهار قسم التواصل' },
  ];

  for (const setting of settings) {
    const created = await prisma.siteSettings.create({ data: setting });
    console.log('✅ Setting created:', created.key);
  }

  console.log('\n🎉 Database seeding completed successfully!');
  console.log('\n📧 Admin credentials:');
  console.log('   Email: admin@portfolio.com');
  console.log('   Password: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

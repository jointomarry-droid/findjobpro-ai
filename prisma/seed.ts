import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "technology" },
      update: {},
      create: { name: "Technology", slug: "technology", description: "Software, hardware, and IT jobs" },
    }),
    prisma.category.upsert({
      where: { slug: "finance" },
      update: {},
      create: { name: "Finance", slug: "finance", description: "Banking, investment, and financial services" },
    }),
    prisma.category.upsert({
      where: { slug: "healthcare" },
      update: {},
      create: { name: "Healthcare", slug: "healthcare", description: "Medical, nursing, and health services" },
    }),
    prisma.category.upsert({
      where: { slug: "design" },
      update: {},
      create: { name: "Design", slug: "design", description: "UI/UX, graphic, and product design" },
    }),
    prisma.category.upsert({
      where: { slug: "marketing" },
      update: {},
      create: { name: "Marketing", slug: "marketing", description: "Digital marketing, content, and branding" },
    }),
  ]);
  console.log(`Created ${categories.length} categories`);

  // 2. Skills
  const skills = await Promise.all([
    prisma.skill.upsert({ where: { slug: "javascript" }, update: {}, create: { name: "JavaScript", slug: "javascript", category: "Programming" } }),
    prisma.skill.upsert({ where: { slug: "typescript" }, update: {}, create: { name: "TypeScript", slug: "typescript", category: "Programming" } }),
    prisma.skill.upsert({ where: { slug: "react" }, update: {}, create: { name: "React", slug: "react", category: "Frontend" } }),
    prisma.skill.upsert({ where: { slug: "nextjs" }, update: {}, create: { name: "Next.js", slug: "nextjs", category: "Frontend" } }),
    prisma.skill.upsert({ where: { slug: "nodejs" }, update: {}, create: { name: "Node.js", slug: "nodejs", category: "Backend" } }),
    prisma.skill.upsert({ where: { slug: "python" }, update: {}, create: { name: "Python", slug: "python", category: "Programming" } }),
    prisma.skill.upsert({ where: { slug: "postgresql" }, update: {}, create: { name: "PostgreSQL", slug: "postgresql", category: "Database" } }),
    prisma.skill.upsert({ where: { slug: "aws" }, update: {}, create: { name: "AWS", slug: "aws", category: "Cloud" } }),
    prisma.skill.upsert({ where: { slug: "docker" }, update: {}, create: { name: "Docker", slug: "docker", category: "DevOps" } }),
    prisma.skill.upsert({ where: { slug: "git" }, update: {}, create: { name: "Git", slug: "git", category: "DevOps" } }),
  ]);
  console.log(`Created ${skills.length} skills`);

  // 3. Users
  const passwordHash = await bcrypt.hash("password123", 10);

  const jobSeeker = await prisma.user.upsert({
    where: { email: "jobseeker@test.com" },
    update: {},
    create: {
      email: "jobseeker@test.com",
      name: "Test Job Seeker",
      passwordHash,
      role: "JOB_SEEKER",
      emailVerified: true,
    },
  });

  const employer = await prisma.user.upsert({
    where: { email: "employer@test.com" },
    update: {},
    create: {
      email: "employer@test.com",
      name: "Test Employer",
      passwordHash,
      role: "EMPLOYER",
      emailVerified: true,
    },
  });
  console.log("Created 2 test users");

  // 4. Company
  const company = await prisma.company.upsert({
    where: { slug: "techcorp" },
    update: {},
    create: {
      name: "TechCorp",
      slug: "techcorp",
      description: "Leading technology company building the future of work.",
      website: "https://techcorp.example.com",
      industry: "Technology",
      companySize: "201-500",
      foundedYear: 2015,
      headquartersCountry: "US",
      headquartersCity: "San Francisco",
      verified: true,
    },
  });
  console.log("Created company: TechCorp");

  // 5. Company Member (employer as admin)
  await prisma.companyMember.upsert({
    where: { userId_companyId: { userId: employer.id, companyId: company.id } },
    update: {},
    create: {
      userId: employer.id,
      companyId: company.id,
      role: "admin",
    },
  });
  console.log("Created company member (employer as admin of TechCorp)");

  // 6. Jobs
  const technologyCategory = categories.find((c) => c.slug === "technology")!;

  const job1 = await prisma.job.upsert({
    where: { slug: "senior-frontend-engineer" },
    update: {},
    create: {
      companyId: company.id,
      categoryId: technologyCategory.id,
      title: "Senior Frontend Engineer",
      slug: "senior-frontend-engineer",
      description:
        "We are looking for a Senior Frontend Engineer to join our team and build amazing user experiences with modern web technologies.",
      requirements:
        "5+ years of experience with React/Next.js, strong TypeScript skills, experience with state management, and a passion for clean code.",
      responsibilities:
        "Lead frontend development, mentor junior developers, architect scalable UI components, and collaborate with designers.",
      benefits:
        "Competitive salary, remote work, health insurance, 401k matching, unlimited PTO.",
      jobType: "FULL_TIME",
      experienceLevel: "SENIOR",
      remoteType: "HYBRID",
      salaryMin: 140000,
      salaryMax: 180000,
      salaryCurrency: "USD",
      country: "US",
      city: "San Francisco",
      skillsRequired: ["JavaScript", "TypeScript", "React", "Next.js"],
      status: "ACTIVE",
      views: 150,
      applicationsCount: 12,
    },
  });

  const job2 = await prisma.job.upsert({
    where: { slug: "full-stack-developer" },
    update: {},
    create: {
      companyId: company.id,
      categoryId: technologyCategory.id,
      title: "Full Stack Developer",
      slug: "full-stack-developer",
      description:
        "Join our engineering team to build and maintain full-stack applications using Node.js and React.",
      requirements:
        "3+ years of experience with full-stack development, knowledge of PostgreSQL, and experience with cloud services.",
      responsibilities:
        "Develop and maintain APIs, build frontend features, manage databases, and deploy to production.",
      benefits:
        "Competitive salary, flexible hours, health insurance, learning budget.",
      jobType: "FULL_TIME",
      experienceLevel: "MID",
      remoteType: "REMOTE",
      salaryMin: 100000,
      salaryMax: 140000,
      salaryCurrency: "USD",
      country: "US",
      city: "Austin",
      skillsRequired: ["JavaScript", "TypeScript", "React", "Node.js", "PostgreSQL"],
      status: "ACTIVE",
      views: 200,
      applicationsCount: 25,
    },
  });
  console.log("Created 2 jobs");

  // 7. Subscription for job seeker
  const now = new Date();
  const oneYearLater = new Date(now);
  oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);

  await prisma.subscription.upsert({
    where: { userId: jobSeeker.id },
    update: {},
    create: {
      userId: jobSeeker.id,
      planName: "Free",
      planType: "FREE",
      status: "ACTIVE",
      aiCreditsRemaining: 10,
      aiCreditsTotal: 10,
      currentPeriodStart: now,
      currentPeriodEnd: oneYearLater,
    },
  });
  console.log("Created Free subscription for job seeker");

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

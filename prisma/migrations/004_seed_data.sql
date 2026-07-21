-- 004: Seed Test Data
-- Run this AFTER 002_idempotent_schema.sql and 003_storage_buckets.sql

-- Categories
INSERT INTO "Category" (id, name, slug, description, "isActive") VALUES
  ('cat-001', 'Technology', 'technology', 'Software, IT, and tech roles', true),
  ('cat-002', 'Healthcare', 'healthcare', 'Medical and health services', true),
  ('cat-003', 'Finance', 'finance', 'Banking, accounting, and finance', true),
  ('cat-004', 'Marketing', 'marketing', 'Digital marketing and advertising', true),
  ('cat-005', 'Education', 'education', 'Teaching and training', true),
  ('cat-006', 'Design', 'design', 'UI/UX, graphic, and product design', true),
  ('cat-007', 'Sales', 'sales', 'Business development and sales', true),
  ('cat-008', 'Engineering', 'engineering', 'Mechanical, civil, and electrical', true)
ON CONFLICT (id) DO NOTHING;

-- Skills
INSERT INTO "Skill" (id, name, category) VALUES
  ('sk-001', 'JavaScript', 'Programming'),
  ('sk-002', 'TypeScript', 'Programming'),
  ('sk-003', 'React', 'Frontend'),
  ('sk-004', 'Next.js', 'Frontend'),
  ('sk-005', 'Node.js', 'Backend'),
  ('sk-006', 'Python', 'Programming'),
  ('sk-007', 'PostgreSQL', 'Database'),
  ('sk-008', 'AWS', 'Cloud'),
  ('sk-009', 'Docker', 'DevOps'),
  ('sk-010', 'Figma', 'Design'),
  ('sk-011', 'UI/UX Design', 'Design'),
  ('sk-012', 'Project Management', 'Management'),
  ('sk-013', 'Agile', 'Methodology'),
  ('sk-014', 'SQL', 'Database'),
  ('sk-015', 'Git', 'Tools')
ON CONFLICT (id) DO NOTHING;

-- Companies
INSERT INTO "Company" (id, name, slug, description, industry, size, website, "isActive") VALUES
  ('comp-001', 'TechCorp AI', 'techcorp-ai', 'Leading AI solutions provider', 'Technology', '201-500', 'https://techcorp-ai.com', true),
  ('comp-002', 'HealthPlus', 'healthplus', 'Modern healthcare platform', 'Healthcare', '51-200', 'https://healthplus.com', true),
  ('comp-003', 'FinanceHub', 'financehub', 'Digital banking innovation', 'Finance', '501-1000', 'https://financehub.com', true),
  ('comp-004', 'StartupXYZ', 'startupxyz', 'Fast-growing B2B SaaS startup', 'Technology', '11-50', 'https://startupxyz.io', true),
  ('comp-005', 'DesignStudio', 'designstudio', 'Creative design agency', 'Design', '11-50', 'https://designstudio.co', true)
ON CONFLICT (id) DO NOTHING;

-- Jobs
INSERT INTO "Job" (id, title, slug, description, requirements, responsibilities, "companyId", "categoryId", type, experience, salary_min, salary_max, location, remote, "isActive", "postedAt") VALUES
  ('job-001', 'Senior Frontend Developer', 'senior-frontend-developer', 
   'Join our team to build cutting-edge web applications using React and Next.js.',
   '5+ years React experience, TypeScript proficiency, modern CSS knowledge',
   'Lead frontend architecture, mentor junior devs, code review',
   'comp-001', 'cat-001', 'FULL_TIME', 'SENIOR', 120000, 160000, 'San Francisco, CA', true, true, NOW()),
  ('job-002', 'Full Stack Engineer', 'full-stack-engineer',
   'Build and maintain scalable web applications from frontend to backend.',
   '3+ years full stack experience, React & Node.js, PostgreSQL',
   'Develop features across the stack, write tests, participate in sprint planning',
   'comp-004', 'cat-001', 'FULL_TIME', 'MID', 90000, 130000, 'Remote', true, true, NOW()),
  ('job-003', 'Product Designer', 'product-designer',
   'Design intuitive user experiences for our SaaS platform.',
   '3+ years product design, Figma expertise, UX research skills',
   'Create wireframes, prototypes, conduct user testing, collaborate with PMs',
   'comp-005', 'cat-006', 'FULL_TIME', 'MID', 85000, 120000, 'New York, NY', false, true, NOW()),
  ('job-004', 'Data Scientist', 'data-scientist',
   'Apply ML and statistical methods to solve business problems.',
   'Python, ML frameworks, SQL, statistics background',
   'Build predictive models, analyze data, present findings to stakeholders',
   'comp-001', 'cat-001', 'FULL_TIME', 'SENIOR', 130000, 170000, 'San Francisco, CA', true, true, NOW()),
  ('job-005', 'Healthcare Consultant', 'healthcare-consultant',
   'Help healthcare organizations adopt digital transformation.',
   'Healthcare industry knowledge, consulting experience, analytical skills',
   'Analyze workflows, recommend solutions, manage client relationships',
   'comp-002', 'cat-002', 'FULL_TIME', 'SENIOR', 100000, 140000, 'Boston, MA', false, true, NOW()),
  ('job-006', 'Junior React Developer', 'junior-react-developer',
   'Great opportunity for developers starting their career.',
   '1+ year React, basic JavaScript, eagerness to learn',
   'Build UI components, fix bugs, write unit tests, learn from seniors',
   'comp-004', 'cat-001', 'FULL_TIME', 'JUNIOR', 60000, 80000, 'Remote', true, true, NOW()),
  ('job-007', 'DevOps Engineer', 'devops-engineer',
   'Manage and optimize our cloud infrastructure.',
   'AWS/GCP experience, Docker, Kubernetes, CI/CD pipelines',
   'Maintain infrastructure, automate deployments, monitor system health',
   'comp-001', 'cat-001', 'FULL_TIME', 'MID', 110000, 150000, 'Austin, TX', true, true, NOW()),
  ('job-008', 'Marketing Manager', 'marketing-manager',
   'Lead our marketing efforts and drive growth.',
   '5+ years marketing, digital marketing expertise, analytics',
   'Develop strategy, manage campaigns, analyze ROI, lead team',
   'comp-003', 'cat-004', 'FULL_TIME', 'SENIOR', 95000, 125000, 'Chicago, IL', false, true, NOW())
ON CONFLICT (id) DO NOTHING;

-- Test Users (Supabase Auth)
-- Password: password123 (bcrypt hash)
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, raw_user_meta_data) VALUES
  ('usr-001', 'jobseeker@test.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW(), '{"role":"JOB_SEEKER","name":"John Jobseeker"}'),
  ('usr-002', 'employer@test.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW(), '{"role":"EMPLOYER","name":"Jane Employer"}'),
  ('usr-003', 'admin@test.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW(), '{"role":"ADMIN","name":"Admin User"}')
ON CONFLICT (id) DO NOTHING;

-- User Profiles
INSERT INTO "User" (id, email, name, role, "isVerified") VALUES
  ('usr-001', 'jobseeker@test.com', 'John Jobseeker', 'JOB_SEEKER', true),
  ('usr-002', 'employer@test.com', 'Jane Employer', 'EMPLOYER', true),
  ('usr-003', 'admin@test.com', 'Admin User', 'ADMIN', true)
ON CONFLICT (id) DO NOTHING;

-- Applications
INSERT INTO "Application" (id, "userId", "jobId", status, coverLetter) VALUES
  ('app-001', 'usr-001', 'job-001', 'PENDING', 'I am excited about this frontend role.'),
  ('app-002', 'usr-001', 'job-002', 'REVIEWED', 'My full stack skills are a great fit.'),
  ('app-003', 'usr-001', 'job-006', 'ACCEPTED', 'I am eager to grow as a junior developer.')
ON CONFLICT (id) DO NOTHING;

-- User Skills
INSERT INTO "UserSkill" (id, "userId", "skillId", level) VALUES
  ('us-001', 'usr-001', 'sk-001', 'EXPERT'),
  ('us-002', 'usr-001', 'sk-002', 'ADVANCED'),
  ('us-003', 'usr-001', 'sk-003', 'EXPERT'),
  ('us-004', 'usr-001', 'sk-004', 'ADVANCED'),
  ('us-005', 'usr-001', 'sk-005', 'INTERMEDIATE')
ON CONFLICT (id) DO NOTHING;

-- Notifications
INSERT INTO "Notification" (id, "userId", title, message, type, read) VALUES
  ('not-001', 'usr-001', 'Application Received', 'Your application for Senior Frontend Developer has been received.', 'APPLICATION', false),
  ('not-002', 'usr-001', 'Profile Viewed', 'Your profile was viewed by TechCorp AI.', 'PROFILE', true),
  ('not-003', 'usr-002', 'New Application', 'A new application was received for Full Stack Engineer.', 'APPLICATION', false)
ON CONFLICT (id) DO NOTHING;

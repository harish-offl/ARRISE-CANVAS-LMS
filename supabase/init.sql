-- Supabase Initial Database Schema for ARRiSE Canvas
-- ==================================================

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- Core Tables
-- ============================================================

-- Profiles table - extends the default auth.users
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  role text check (role in ('super_admin', 'institution_admin', 'faculty', 'student')),
  institution_id uuid references institutions(id) null,
  department_id uuid references departments(null) null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Institutions table
create table if not exists institutions (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  code text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Institution members - links users to institutions with roles
create table if not exists institution_members (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users on delete cascade not null,
  institution_id uuid references institutions on delete cascade not null,
  role text check (role in ('super_admin', 'admin', 'hod', 'faculty', 'student')) not null,
  joined_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, institution_id)
);

-- Departments table
create table if not exists departments (
  id uuid primary key default uuid_generate_v4(),
  institution_id uuid references institutions on delete cascade not null,
  name text not null,
  code text,
  hod_id uuid references auth.users(null) null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Academic years
create table if not exists academic_years (
  id uuid primary key default uuid_generate_v4(),
  institution_id uuid references institutions on delete cascade not null,
  name text not null, -- e.g., "2026-27"
  is_current boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Semesters
create table if not exists semesters (
  id uuid primary key default uuid_generate_v4(),
  institution_id uuid references institutions on delete cascade not null,
  academic_year_id uuid references academic_years on delete cascade not null,
  name text not null, -- e.g., "Fall", "Spring", "Semester 1"
  start_date date,
  end_date date,
  is_current boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Courses table
create table if not exists courses (
  id uuid primary key default uuid_generate_v4(),
  institution_id uuid references institutions on delete cascade not null,
  department_id uuid references departments null,
  name text not null,
  code text not null,
  description text,
  faculty_id uuid references auth.users(null) null, -- primary faculty
  semester_id uuid references semesters null,
  capacity integer default 100,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Course members - faculty and student enrolments
create table if not exists course_members (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  role text check (role in ('faculty', 'co-faculty', 'ta', 'student')) not null,
  enrolled_at timestamp with time zone default timezone('utc'::text, now()),
  unique(course_id, user_id, role)
);

-- Course materials/folders
create table if not exists folders (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  parent_id uuid references folders(id) null, -- for hierarchical folders
  name text not null,
  description text,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Course materials
create table if not exists course_materials (
  id uuid primary key default uuid_generate_v4(),
  folder_id uuid references folders on delete cascade null,
  course_id uuid references courses on delete cascade not null,
  uploader_id uuid references auth.users on delete cascade not null,
  title text not null,
  file_path text not null, -- supabase storage path
  file_type text not null, -- pdf, docx, pptx
  file_size integer,
  is_published boolean default true,
  uploaded_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Assignments
create table if not exists assignments (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  faculty_id uuid references auth.users on delete cascade not null,
  title text not null,
  description text,
  max_marks integer not null,
  issue_date timestamp with time zone not null,
  deadline timestamp with time zone not null,
  submission_format text check (submission_format in ('pdf', 'docx', 'pptx')) default 'pdf',
  allow_late_submissions boolean default false,
  is_draft boolean default false,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Assignment targets - which students/groups receive the assignment
create table if not exists assignment_targets (
  id uuid primary key default uuid_generate_v4(),
  assignment_id uuid references assignments on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  target_type text check (target_type in ('individual', 'group', 'class')) default 'class',
  assigned_at timestamp with time zone default timezone('utc'::text, now()
);

-- Submissions
create table if not exists submissions (
  id uuid primary key default uuid_generate_v4(),
  assignment_id uuid references assignments on delete cascade not null,
  student_id uuid references auth.users on delete cascade not null,
  status text check (status in ('draft', 'submitted', 'late', 'under_review', 'graded', 'returned', 'resubmitted')) default 'submitted',
  final_score numeric(5,2),
  feedback text,
  submitted_at timestamp with time zone,
  published_at timestamp with time zone,
  is_late boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Submission versions - preserve every uploaded version
create table if not exists submission_versions (
  id uuid primary key default uuid_generate_v4(),
  submission_id uuid references submissions on delete cascade not null,
  version_number integer not null,
  file_path text not null,
  uploaded_at timestamp with time zone default timezone('utc'::text, now()),
  upload_comment text,
  unique(submission_id, version_number)
);

-- Rubrics
create table if not exists rubrics (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  faculty_id uuid references auth.users on delete cascade not null,
  title text not null,
  description text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Rubric criteria
create table if not exists rubric_criteria (
  id uuid primary key default uuid_generate_v4(),
  rubric_id uuid references rubrics on delete cascade not null,
  title text not null,
  description text,
  max_marks integer not null,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Grades
create table if not exists grades (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references auth.users on delete cascade not null,
  course_id uuid references courses on delete cascade not null,
  assignment_id uuid references assignments null,
  quiz_id uuid references quizzes null,
  numeric_score numeric(5,2),
  letter_grade text,
  feedback text,
  evaluated_by uuid references auth.users on delete cascade not null,
  evaluated_at timestamp with time zone,
  published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Quizzes
create table if not exists quizzes (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  faculty_id uuid references auth.users on delete cascade not null,
  title text not null,
  description text,
  total_marks integer default 100,
  time_limit integer, -- in minutes
  attempt_limit integer default 1,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Quiz questions
create table if not exists quiz_questions (
  id uuid primary key default uuid_generate_v4(),
  quiz_id uuid references quizzes on delete cascade not null,
  question_text text not null,
  question_type text check (question_type in ('multiple_choice', 'multiple_select', 'true_false', 'short_answer')) not null,
  correct_answer text,
  options jsonb, -- for mcq/msq
  marks integer default 1,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Quiz attempts
create table if not exists quiz_attempts (
  id uuid primary key default uuid_generate_v4(),
  quiz_id uuid references quizzes on delete cascade not null,
  student_id uuid references auth.users on delete cascade not null,
  score numeric(5,2),
  completed_at timestamp with time zone,
  time_taken integer, -- in seconds,
  passed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Announcements
create table if not exists announcements (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  faculty_id uuid references auth.users on delete cascade not null,
  title text not null,
  content text,
  is_pinned boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Discussions
create table if not exists discussions (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  faculty_id uuid references auth.users on delete cascade not null,
  title text not null,
  is_pinned boolean default false,
  is_locked boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()
);

-- Discussion replies
create table if not exists discussion_replies (
  id uuid primary key default uuid_generate_v4(),
  discussion_id uuid references discussions on delete cascade not null,
  student_id uuid references auth.users on delete cascade not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Calendar events
create table if not exists calendar_events (
  id uuid primary key default uuid_generate_v4(),
  institution_id uuid references institutions on delete cascade null,
  course_id uuid references courses null,
  title text not null,
  description text,
  event_date timestamp with time zone not null,
  event_type text check (event_type in ('assignment_deadline', 'quiz', 'exam', 'faculty_event', 'general')) default 'general',
  is_all_day boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Inbox/conversations
create table if not exists conversations (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade null,
  participant1 uuid references auth.users on delete cascade not null,
  participant2 uuid references auth.users on delete cascade not null,
  last_message_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Messages
create table if not exists messages (
  id uuid primary key default uuid_generate_v4(),
  conversation_id uuid references conversations on delete cascade not null,
  sender_id uuid references auth.users on delete cascade not null,
  recipient_id uuid references auth.users on delete cascade not null,
  content text not null,
  read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Activity logs
create table if not exists activity_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users on delete cascade not null,
  action text not null,
  target_type text not null, -- assignment, submission, material, etc.
  target_id uuid null,
  details jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Attendance
create table if not exists attendance_sessions (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references courses on delete cascade not null,
  faculty_id uuid references auth.users on delete cascade not null,
  title text not null,
  session_date timestamp with time zone not null,
  is_marked boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create table if not exists attendance_records (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid references attendance_sessions on delete cascade not null,
  student_id uuid references auth.users on delete cascade not null,
  status text check (status in ('present', 'absent', 'late')) default 'present',
  marked_at timestamp with time zone,
  unique(session_id, student_id)
);

-- Enable row level security
alter table profiles enable row level security;
alter table institutions enable row level security;
alter table institution_members enable row level security;
alter table departments enable row level security;
alter table academic_years enable row level security;
alter table semesters enable row level security;
alter table courses enable row level security;
alter table course_members enable row level security;
alter table folders enable row level security;
alter table course_materials enable row level security;
alter table assignments enable row level security;
alter table assignment_targets enable row level security;
alter table submissions enable row level security;
alter table submission_versions enable row level security;
alter table rubrics enable row level security;
alter table rubric_criteria enable row level security;
alter table grades enable row level security;
alter table quizzes enable row level security;
alter table quiz_questions enable row level security;
alter table quiz_attempts enable row level security;
alter table announcements enable row level security;
alter table discussions enable row level security;
alter table discussion_replies enable row level security;
alter table calendar_events enable row level security;
alter table conversations enable row level security;
alter table messages enable row level security;
alter table activity_logs enable row level security;
alter table attendance_sessions enable row level security;
alter table attendance_records enable row level security;
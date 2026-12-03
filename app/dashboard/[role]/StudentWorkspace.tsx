'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ClipboardList,
  Cloud,
  Database,
  FileText,
  Globe,
  GraduationCap,
  HelpCircle,
  Inbox,
  LayoutGrid,
  LogOut,
  Menu,
  Network,
  Search,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react'
import AppearanceSettings from '../../appearance-settings'
import CalendarPage from './CalendarPage'

const navigation = [
  { label: 'Dashboard', icon: LayoutGrid },
  { label: 'Courses', icon: BookOpen },
  { label: 'Study Notes', icon: FileText },
  { label: 'Calendar', icon: Calendar },
  { label: 'Inbox', icon: Inbox },
  { label: 'Institution', icon: Globe },
  { label: 'Notifications', icon: Bell },
  { label: 'Help', icon: HelpCircle },
]

const courses = [
  { title: 'Distributed Computing', code: 'CS3551', icon: Network, tone: 'green' },
  { title: 'Deep Learning', code: 'CS432', icon: BookOpen, tone: 'blue' },
  { title: 'Big Data Analytics', code: 'CCS334', icon: BarChart3, tone: 'pink' },
  { title: 'Data and Information Security', code: 'CS331', icon: ShieldCheck, tone: 'brown' },
  { title: 'Cloud Computing', code: 'CCS335', icon: Cloud, tone: 'orange' },
  { title: 'Healthcare Analytics', code: 'AD3002', icon: Database, tone: 'yellow' },
]

type Course = (typeof courses)[number]
type CourseTab =
  | 'Home'
  | 'Assignments'
  | 'Activity'
  | 'Quizzes'
  | 'Grades'
  | 'People'
  | 'Announcements'
  | 'Discussions'
  | 'Files'
  | 'Syllabus'
  | 'Rubrics'

const courseTabs: CourseTab[] = [
  'Home',
  'Assignments',
  'Activity',
  'Quizzes',
  'Grades',
  'People',
  'Announcements',
  'Discussions',
  'Files',
  'Syllabus',
  'Rubrics',
]

const artwork: Record<string, string> = {
  green: '/course-covers/distributed-computing.png',
  blue: '/course-covers/deep-learning.png',
  pink: '/course-covers/big-data-analytics.png',
  brown: '/course-covers/data-security.png',
  orange: '/course-covers/cloud-computing.png',
  yellow: '/course-covers/healthcare-analytics.png',
}

const sectionDescriptions: Record<string, string> = {
  'Study Notes': 'Your saved notes and study materials will appear here.',
  Calendar: 'Your upcoming classes, due dates, and events will appear here.',
  Inbox: 'Messages from your instructors and classmates will appear here.',
  Institution: 'Information and resources from your institution will appear here.',
  Notifications: "You're all caught up. New notifications will appear here.",
  Help: 'Find answers and support for your learning workspace here.',
  'Patch Notes': "You're viewing the latest demo version of ARRiSE Canvas.",
}

function CourseCards({ onOpen }: { onOpen: (course: Course) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => {
        const { title, code, tone } = course
        return (
        <button
          key={code}
          type="button"
          onClick={() => onOpen(course)}
          className="group overflow-hidden rounded-2xl border border-border/15 bg-card text-left transition hover:-translate-y-0.5 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-highlight)]"
        >
          <div className="relative h-36 overflow-hidden bg-surface-muted">
            <Image
              src={artwork[tone]}
              alt={`${title} course cover`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover"
            />
            <div className="absolute bottom-3 left-4 rounded-full bg-[var(--brand-primary)]/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-primary-foreground">
              {code}
            </div>
          </div>
          <div className="flex min-h-14 items-center justify-between gap-3 px-3.5 py-3">
            <span className="line-clamp-1 text-sm font-semibold text-foreground">{title}</span>
            <span className="shrink-0 text-brand-green">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
        </button>
        )
      })}
    </div>
  )
}

function CourseTable({ onOpen }: { onOpen: (course: Course) => void }) {
  const [favorites, setFavorites] = useState<string[]>([])

  function toggleFavorite(code: string) {
    setFavorites((current) =>
      current.includes(code) ? current.filter((favorite) => favorite !== code) : [...current, code],
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border/15">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead className="bg-surface/[0.04] text-[11px] font-semibold uppercase tracking-wide text-secondary-text">
          <tr>
            <th className="px-4 py-4 font-medium">Favorite</th>
            <th className="px-4 py-4 font-medium">Course</th>
            <th className="px-4 py-4 font-medium">Nickname</th>
            <th className="px-4 py-4 font-medium">Term</th>
            <th className="px-4 py-4 font-medium">Enrolled as</th>
            <th className="px-4 py-4 font-medium">Published</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => {
            const isFavorite = favorites.includes(course.code)
            return (
              <tr key={course.code} className="border-t border-border/10 text-sm">
                <td className="px-4 py-3">
                  <button
                    type="button"
                    aria-label={`${isFavorite ? 'Remove' : 'Add'} ${course.title} ${isFavorite ? 'from' : 'to'} favorites`}
                    aria-pressed={isFavorite}
                    onClick={() => toggleFavorite(course.code)}
                    className="rounded p-1 text-secondary-text transition hover:text-brand-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-highlight)]"
                  >
                    <Star                                                             className={`h-4 w-4 ${isFavorite ? 'fill-[var(--brand-highlight)] text-brand-green' : ''}`} />
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onOpen(course)}
                    className="flex items-center gap-2 text-left font-medium text-foreground hover:text-brand-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-highlight)]"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                    <span>{course.title} <span className="text-secondary-text">· {course.code}</span></span>
                  </button>
                </td>
                <td className="px-4 py-3 text-secondary-text">—</td>
                <td className="px-4 py-3 text-secondary-text">—</td>
                <td className="px-4 py-3">Student</td>
                <td className="px-4 py-3 text-brand-green">Yes</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function PeopleDirectory() {
  const [query, setQuery] = useState('')
  const people = [
    { name: 'Course Instructor', role: 'Teacher' },
    { name: 'Student 01', role: 'Student' },
    { name: 'Student 02', role: 'Student' },
    { name: 'Student 03', role: 'Student' },
  ]
  const filteredPeople = people.filter((person) =>
    person.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary-text">People in this course</h3>
        <label className="mt-3 flex max-w-md items-center gap-2 rounded-lg border border-border/20 bg-surface/[0.04] px-3 py-2.5">
          <Search className="h-4 w-4 text-secondary-text" />
          <span className="sr-only">Search people</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search people..."
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-secondary-text"
          />
        </label>
      </div>
      <ul className="divide-y divide-[var(--brand-highlight)]/10 rounded-xl border border-border/15">
        {filteredPeople.map((person, index) => (
          <li key={person.name} className="flex items-center gap-3 px-4 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-surface-muted text-xs font-semibold text-brand-green">
              {index === 0 ? 'I' : `S${index}`}
            </span>
            <span className="flex-1 text-sm font-medium">{person.name}</span>
            <span className="rounded-full bg-surface-muted/60 px-3 py-1 text-xs text-secondary-text">{person.role}</span>
          </li>
        ))}
        {filteredPeople.length === 0 && (
          <li className="px-4 py-8 text-center text-sm text-secondary-text">No people match that search.</li>
        )}
      </ul>
    </div>
  )
}

function CourseTabContent({ course, tab }: { course: Course; tab: CourseTab }) {
  if (tab === 'Home' || tab === 'Activity' || tab === 'Quizzes' || tab === 'Announcements' || tab === 'Discussions') {
    const messages: Partial<Record<CourseTab, string>> = {
      Home: 'No modules yet. Your instructor will add course content here.',
      Activity: 'No activities yet.',
      Quizzes: 'No quizzes yet.',
      Announcements: 'No announcements yet.',
      Discussions: 'No discussions yet. Start one to get the conversation going.',
    }

    return (
      <div className="flex min-h-[190px] items-center justify-center rounded-xl border border-dashed border-border/20 px-5 text-center text-sm text-secondary-text">
        {messages[tab]}
      </div>
    )
  }

  if (tab === 'Assignments') {
    return (
      <div className="space-y-3">
        {[
          { title: 'Assignment II', due: 'Due Dec 10, 2026', status: 'Submitted' },
          { title: 'Assignment I', due: 'Due Dec 17, 2026', status: 'In progress' },
        ].map((assignment) => (
          <article key={assignment.title} className="flex items-center gap-4 rounded-xl border border-border/15 p-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-muted/60 text-brand-green">
              <ClipboardList className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold">{assignment.title}</h3>
              <p className="mt-1 text-xs text-secondary-text">{assignment.due} · 40 marks</p>
            </div>
            <span className="rounded-full bg-surface-muted/60 px-3 py-1.5 text-xs font-medium text-brand-green">
              {assignment.status}
            </span>
          </article>
        ))}
      </div>
    )
  }

  if (tab === 'Grades') {
    return (
      <div className="flex min-h-[190px] items-center justify-center rounded-xl border border-dashed border-border/20 px-5 text-center text-sm text-secondary-text">
        The gradebook is only visible to the course teacher.
      </div>
    )
  }

  if (tab === 'People') {
    return <PeopleDirectory />
  }

  if (tab === 'Files') {
    const folders = [
      ['UNIT I PDF Notes', '6 files'],
      ['UNIT I Hand Written Notes', '1 file'],
      ['UNIT II PDF Notes', '7 files'],
      ['UNIT II Hand Written Notes', '1 file'],
      ['UNIT III PDF Notes', '6 files'],
      ['UNIT IV Hand Written Notes', '1 file'],
    ]

    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {folders.map(([name, count]) => (
          <article key={name} className="overflow-hidden rounded-xl border border-border/15 bg-surface">
            <div className="relative h-36 bg-surface-secondary">
              <Image
                src="/course-covers/notes-folder.jpg"
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-contain p-2"
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-foreground">{name}</h3>
              <p className="mt-1 text-xs text-secondary-text">{count}</p>
            </div>
          </article>
        ))}
      </div>
    )
  }

  if (tab === 'Syllabus') {
    return (
      <article className="rounded-xl border border-border/15 p-5 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wide text-secondary-text">{course.code} · {course.title}</p>
        <h3 className="mt-5 text-xl font-semibold">Course objectives</h3>
        <p className="mt-3 text-sm leading-6 text-secondary-text">
          Build a strong foundation in the key concepts, tools, and practical methods covered in this course.
        </p>
        <h3 className="mt-7 text-xl font-semibold">Course overview</h3>
        <p className="mt-3 text-sm leading-6 text-secondary-text">
          Course topics and learning materials will be provided by your instructor.
        </p>
      </article>
    )
  }

  return (
    <div className="flex min-h-[190px] items-center justify-center rounded-xl border border-dashed border-border/20 px-5 text-center text-sm text-secondary-text">
      Reusable marking schemes and criteria will appear here when available.
    </div>
  )
}

function CourseWorkspace({
  course,
  activeTab,
  onSelectTab,
  onBack,
}: {
  course: Course
  activeTab: CourseTab
  onSelectTab: (tab: CourseTab) => void
  onBack: () => void
}) {
  return (
    <div className="grid min-h-[calc(100vh-68px)] md:grid-cols-[180px_minmax(0,1fr)]">
      <nav aria-label="Course navigation" className="border-b border-border/10 p-3 md:border-b-0 md:border-r">
        <button
          type="button"
          onClick={onBack}
          className="mb-3 flex items-center gap-2 px-3 py-2 text-xs text-secondary-text transition hover:text-brand-green"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All courses
        </button>
        <div className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
          {courseTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onSelectTab(tab)}
              aria-current={activeTab === tab ? 'page' : undefined}
              className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm transition md:w-full ${
                activeTab === tab
                  ? 'bg-surface/[0.06] font-semibold text-foreground md:border-l-2 md:border-primary'
                  : 'text-secondary-text hover:bg-surface/[0.04] hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </nav>

      <section className="min-w-0 p-4 sm:p-6 lg:p-8">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">{activeTab === 'Home' ? 'Course Home' : activeTab}</h2>
            <p className="mt-1 text-xs text-secondary-text">{course.code} · {course.title}</p>
          </div>
        </header>
        <CourseTabContent course={course} tab={activeTab} />
      </section>
    </div>
  )
}

export default function StudentWorkspace() {
  const [activeSection, setActiveSection] = useState('Dashboard')
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [activeCourseTab, setActiveCourseTab] = useState<CourseTab>('Home')

  function openCourse(course: Course) {
    setSelectedCourse(course)
    setActiveCourseTab('Home')
    setActiveSection('Courses')
    setMobileOpen(false)
  }

  function selectSection(section: string) {
    setActiveSection(section)
    setSelectedCourse(null)
    setMobileOpen(false)
  }

  return (
    <main className="flex min-h-screen bg-card text-foreground">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/70 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen shrink-0 flex-col border-r border-border/15 bg-card transition-all duration-200 md:sticky md:top-0 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'w-[76px]' : 'w-[248px]'}`}
      >
        <div className={`flex h-[68px] shrink-0 items-center border-b border-border/10 ${collapsed ? 'justify-center px-2' : 'justify-between px-4'}`}>
          <Link href="/" aria-label="ARRiSE Canvas home" className="flex min-w-0 items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            {!collapsed && <span className="truncate text-sm font-bold text-foreground">ARRiSE Canvas</span>}
          </Link>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-secondary-text hover:bg-surface-muted md:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Student navigation" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => {
              const isActive = activeSection === label
              return (
                <li key={label}>
                  <button
                    type="button"
                    title={collapsed ? label : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => selectSection(label)}
                    className={`flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-surface-muted text-foreground'
                        : 'text-secondary-text hover:bg-surface-muted/60 hover:text-foreground'
                    } ${collapsed ? 'justify-center px-0' : ''}`}
                  >
                    <Icon className={`h-[18px] w-[18px] shrink-0 ${isActive ? 'text-brand-green' : ''}`} />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-border/10 p-3">
          <button
            type="button"
            onClick={() => selectSection('Patch Notes')}
            title={collapsed ? 'Patch Notes' : undefined}
            className={`mb-3 flex h-9 w-full items-center gap-3 rounded-lg px-2 text-sm text-secondary-text transition hover:bg-surface-muted/60 hover:text-foreground ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <ClipboardList className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Patch Notes</span>}
          </button>

          <AppearanceSettings variant="sidebar" collapsed={collapsed} />

          <div className={`flex items-center gap-3 border-t border-border/10 py-3 ${collapsed ? 'justify-center' : 'px-1'}`}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              DS
            </span>
            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-foreground">Demo Student</p>
                <p className="text-[11px] text-secondary-text">Student</p>
              </div>
            )}
          </div>

          <Link
            href="/login"
            title={collapsed ? 'Log out' : undefined}
            className={`flex h-9 items-center gap-3 rounded-lg px-2 text-sm text-secondary-text transition hover:bg-surface-muted/60 hover:text-foreground ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Log out</span>}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            className={`mt-2 flex h-8 w-full items-center gap-2 rounded-lg px-2 text-xs text-secondary-text transition hover:bg-surface-muted/60 hover:text-foreground ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      <section className="min-w-0 flex-1">
        <header className="flex h-[68px] items-center gap-3 border-b border-border/10 px-4 sm:px-7">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-foreground hover:bg-surface-muted md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">
            {selectedCourse?.title ?? activeSection}
          </h1>
          <span className="ml-auto hidden rounded-full border border-border/20 px-3 py-1 text-xs text-secondary-text sm:inline-flex">
            Student workspace
          </span>
        </header>

        <div className="px-4 py-6 sm:px-7 sm:py-8">
          {selectedCourse ? (
            <CourseWorkspace
              course={selectedCourse}
              activeTab={activeCourseTab}
              onSelectTab={setActiveCourseTab}
              onBack={() => {
                setSelectedCourse(null)
                setActiveCourseTab('Home')
              }}
            />
          ) : activeSection === 'Dashboard' ? (
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_240px]">
              <section className="min-w-0">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <h2 className="text-base font-semibold sm:text-lg">Your Courses</h2>
                  <span className="text-xs text-secondary-text">{courses.length} courses</span>
                </div>
                <CourseCards onOpen={openCourse} />
              </section>
              <aside aria-label="To Do">
                <div className="flex items-center justify-between border-b border-border/25 pb-3">
                  <h2 className="text-base font-semibold">To Do</h2>
                  <span className="rounded-md bg-surface-muted px-2 py-1 text-[10px] font-semibold text-brand-green">0</span>
                </div>
                <div className="flex min-h-24 items-center justify-center text-sm text-secondary-text">
                  Nothing for now.
                </div>
              </aside>
            </div>
          ) : activeSection === 'Courses' ? (
            <section>
              <h2 className="mb-5 text-lg font-semibold">All Courses</h2>
              <CourseTable onOpen={openCourse} />
            </section>
          ) : activeSection === 'Calendar' ? (
            <CalendarPage />
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-border/15 bg-surface-muted/15 px-6 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-muted text-brand-green">
                <FileText className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{activeSection}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-secondary-text">
                {sectionDescriptions[activeSection] ?? 'This section is part of the student demo workspace.'}
              </p>
              <button
                type="button"
                onClick={() => selectSection('Dashboard')}
                className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Back to dashboard
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, GraduationCap, Users } from 'lucide-react'
import StudentWorkspace from './StudentWorkspace'
import AppearanceSettings from '../../appearance-settings'

const dashboards = {
  admin: {
    role: 'Admin',
    heading: 'Institution overview',
    description: 'A snapshot of activity across your learning community.',
    icon: GraduationCap,
    stats: [
      { label: 'Active students', value: '2,480', detail: 'Across all programs' },
      { label: 'Faculty members', value: '126', detail: 'Teaching this term' },
      { label: 'Active courses', value: '84', detail: 'Across departments' },
    ],
  },
  faculty: {
    role: 'Faculty',
    heading: 'Teaching overview',
    description: 'Keep up with your courses, assignments, and students.',
    icon: BookOpen,
    stats: [
      { label: 'My courses', value: '4', detail: 'This semester' },
      { label: 'To review', value: '18', detail: 'Submissions awaiting feedback' },
      { label: 'Students', value: '112', detail: 'Across your courses' },
    ],
  },
  hod: {
    role: 'HOD',
    heading: 'Department overview',
    description: 'Monitor department courses, faculty, and student progress.',
    icon: Users,
    stats: [
      { label: 'Department courses', value: '24', detail: 'Running this semester' },
      { label: 'Faculty members', value: '32', detail: 'In your department' },
      { label: 'Students', value: '680', detail: 'Currently enrolled' },
    ],
  },
  student: {
    role: 'Student',
    heading: 'Your learning overview',
    description: 'Pick up where you left off and see what is coming up.',
    icon: GraduationCap,
    stats: [
      { label: 'My courses', value: '6', detail: 'This semester' },
      { label: 'Due this week', value: '3', detail: 'Assignments and quizzes' },
      { label: 'Completed', value: '18', detail: 'Learning activities' },
    ],
  },
} as const

export function generateStaticParams() {
  return Object.keys(dashboards).map((role) => ({ role }))
}

export default function DemoDashboardPage({
  params,
}: {
  params: Promise<{ role: string }>
}) {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-screen place-items-center bg-surface text-sm text-foreground">
          <p role="status">Loading your workspace...</p>
        </main>
      }
    >
      <RoleDashboard params={params} />
    </Suspense>
  )
}

async function RoleDashboard({
  params,
}: {
  params: Promise<{ role: string }>
}) {
  const { role } = await params

  if (!Object.hasOwn(dashboards, role)) {
    notFound()
  }

  if (role === 'student') {
    return <StudentWorkspace />
  }

  const dashboard = dashboards[role as keyof typeof dashboards]
  const Icon = dashboard.icon

  return (
    <main className="min-h-screen bg-surface px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 text-foreground">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              ARRiSE <span className="font-medium text-foreground">Canvas</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <AppearanceSettings variant="inline" collapsed />
            <span className="rounded-full bg-brand-lime px-3 py-1.5 text-sm font-medium text-foreground">
              Demo · {dashboard.role}
            </span>
            <Link
              href="/login"
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Sign out
            </Link>
          </div>
        </header>

        <section className="mt-10 rounded-3xl bg-gradient-to-br from-surface-muted to-background p-7 text-foreground sm:p-10">
          <div className="flex items-center gap-3 text-foreground/75">
            <Icon className="h-5 w-5" />
            <span className="text-sm font-medium">{dashboard.role} workspace</span>
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{dashboard.heading}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-foreground/75">{dashboard.description}</p>
        </section>

        <section aria-label={`${dashboard.role} statistics`} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dashboard.stats.map((stat) => (
            <article key={stat.label} className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-sm font-medium text-foreground">{stat.label}</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{stat.value}</p>
              <p className="mt-2 text-sm text-foreground">{stat.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-semibold text-foreground">Upcoming</h2>
                <p className="text-sm text-foreground">Your next important dates</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-foreground">
              Your calendar and upcoming activities will appear here.
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-semibold text-foreground">Quick start</h2>
                <p className="text-sm text-foreground">Explore your workspace</p>
              </div>
            </div>
            <Link
              href="/"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Return to the home page
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </article>
        </section>
      </div>
    </main>
  )
}

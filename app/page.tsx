import type { ComponentType, ReactNode } from "react"
import {
  BookOpen,
  GraduationCap,
  ClipboardList,
  BarChart3,
  CheckCircle2,
  Layers,
  MessageSquare,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Star,
  Bell,
  Search,
  Globe,
  Settings,
  LayoutGrid,
  Clock,
} from "lucide-react"
import AppearanceSettings from "./appearance-settings"

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-brand-green/20">
        <GraduationCap className="h-5 w-5" />
      </div>
      <span className="text-lg font-bold tracking-tight text-foreground">
        ARRiSE <span className="font-medium text-foreground">Canvas</span>
      </span>
    </div>
  )
}

function Pill({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 shadow-sm">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-surface text-foreground">
        <Globe className="h-3 w-3" />
      </span>
      <span className="text-sm font-medium text-secondary-text">{label}</span>
    </div>
  )
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span
      className="grid h-6 w-6 place-items-center rounded-full text-[9px] font-bold ring-2 ring-border"
      style={{
        backgroundColor: color,
        color: 'var(--on-accent)',
      }}
    >
      {initials}
    </span>
  )
}

function MiniCard({
  tag,
  color,
  title,
  progress,
  avatars,
  meta,
}: {
  tag: string
  color: string
  title: string
  progress: number
  avatars: [string, string][]
  meta: string
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
      <span
        className="inline-block rounded-md px-2 py-0.5 text-[9px] font-semibold"
        style={{
          backgroundColor: `color-mix(in srgb, ${color} 14%, var(--surface))`,
          color: 'var(--text-primary)',
        }}
      >
        {tag}
      </span>
      <p className="mt-2 text-[11px] font-semibold leading-snug text-foreground">{title}</p>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface">
        <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: color }} />
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {avatars.map(([ini, c], i) => (
            <Avatar key={i} initials={ini} color={c} />
          ))}
        </div>
        <span className="flex items-center gap-1 text-[9px] text-secondary-text">
          <Clock className="h-2.5 w-2.5" /> {meta}
        </span>
      </div>
    </div>
  )
}

function DashboardMockup() {
  const columns = [
    {
      name: "New Tasks",
      count: 6,
      cards: [
        { tag: "Data Structures", color: "var(--module-crm)", title: "Linked List Assignment", progress: 55, avatars: [["AS", "var(--module-crm)"], ["RK", "var(--module-projects)"]] as [string, string][], meta: "2d left" },
        { tag: "Algorithms", color: "var(--module-projects)", title: "Graph Traversal Quiz", progress: 30, avatars: [["MP", "var(--module-projects)"]] as [string, string][], meta: "5d left" },
      ],
    },
    {
      name: "Submitted",
      count: 4,
      cards: [
        { tag: "Operating Systems", color: "var(--module-finance)", title: "Process Scheduling Lab", progress: 80, avatars: [["NV", "var(--module-crm)"], ["TP", "var(--module-projects)"]] as [string, string][], meta: "1d left" },
        { tag: "Databases", color: "var(--module-team)", title: "Normalization Exercise", progress: 65, avatars: [["SK", "var(--module-team)"]] as [string, string][], meta: "3d left" },
      ],
    },
    {
      name: "Under Review",
      count: 7,
      cards: [
        { tag: "Machine Learning", color: "var(--module-crm)", title: "Regression Project", progress: 45, avatars: [["AR", "var(--module-crm)"], ["JD", "var(--module-analytics)"], ["KL", "var(--module-projects)"]] as [string, string][], meta: "4d left" },
        { tag: "Networks", color: "var(--warning)", title: "Socket Programming", progress: 90, avatars: [["BN", "var(--warning)"]] as [string, string][], meta: "6h left" },
      ],
    },
    {
      name: "Graded",
      count: 12,
      cards: [
        { tag: "Discrete Math", color: "var(--module-tasks)", title: "Set Theory Worksheet", progress: 100, avatars: [["PL", "var(--module-crm)"], ["QM", "var(--module-tasks)"]] as [string, string][], meta: "Done" },
        { tag: "Web Dev", color: "var(--module-projects)", title: "Responsive Portfolio", progress: 100, avatars: [["ZA", "var(--module-crm)"]] as [string, string][], meta: "Done" },
      ],
    },
  ]

  return (
    <div className="mx-auto w-full max-w-[980px]">
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-foreground/10">
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Logo />
          </div>
          <div className="hidden items-center gap-5 text-[11px] font-medium text-foreground md:flex">
            <span className="text-foreground">Dashboard</span>
            <span>My Courses</span>
            <span>Assignments</span>
            <span>Grades</span>
            <span>Calendar</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <Search className="h-3.5 w-3.5" />
            <Bell className="h-3.5 w-3.5" />
            <Avatar initials="AS" color="var(--brand-primary)" />
          </div>
        </div>

        <div className="flex">
          <div className="hidden w-40 shrink-0 border-r border-border bg-surface p-3 sm:block">
            <div className="space-y-1.5">
              {[
                { icon: LayoutGrid, label: "Dashboard", active: true },
                { icon: BookOpen, label: "Courses" },
                { icon: ClipboardList, label: "Assignments" },
                { icon: BarChart3, label: "Grades" },
                { icon: MessageSquare, label: "Messages" },
                { icon: Settings, label: "Settings" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
                    item.active ? "bg-surface text-foreground" : "text-foreground"
                  }`}
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-foreground">Task Board</span>
                <span className="rounded-full bg-surface px-2 py-0.5 text-[9px] font-semibold text-foreground">
                  Fall 2026
                </span>
              </div>
              <div className="hidden -space-x-1.5 sm:flex">
                <Avatar initials="AS" color="var(--brand-primary)" />
                <Avatar initials="RK" color="var(--brand-action)" />
                <Avatar initials="MP" color="var(--brand-action)" />
                <Avatar initials="NV" color="var(--brand-primary)" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {columns.map((col) => (
                <div key={col.name} className="rounded-xl bg-surface p-2">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-[10px] font-semibold text-foreground">{col.name}</span>
                    <span className="rounded-md bg-surface px-1.5 text-[9px] font-semibold text-foreground">
                      {col.count}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {col.cards.map((card) => (
                      <MiniCard key={card.title} {...card} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureCard({
  icon: Icon,
  bg,
  title,
  desc,
  children,
  className = "",
}: {
  icon: ComponentType<{ className?: string }>
  bg: string
  title: string
  desc: string
  children?: ReactNode
  className?: string
}) {
  return (
    <div className={`flex flex-col rounded-2xl border border-border bg-surface p-5 text-left ${className}`}>
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-lg text-foreground" style={{ backgroundColor: bg }}>
          <Icon className="h-4 w-4" />
        </span>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-foreground">{desc}</p>
      {children && <div className="mt-4 flex-1">{children}</div>}
    </div>
  )
}

export default function Home() {
  const stats = [
    { value: "40%", label: "Faster grading and automated workflows" },
    { value: "3x", label: "Higher student engagement and real-time updates" },
    { value: "100%", label: "Real-time insights across every course" },
    { value: "10k+", label: "Active learners, faculty and growing teams" },
  ]

  const steps = [
    {
      num: "01",
      title: "Simple And Fast Setup",
      desc: "Create your institution, invite faculty, and import courses in minutes.",
      highlight: true,
    },
    {
      num: "02",
      title: "Work Together Effortlessly",
      desc: "Assignments, discussions and grading flow in one connected workspace.",
    },
    {
      num: "03",
      title: "Monitor Your Progress",
      desc: "Track performance with real-time dashboards and actionable insights.",
    },
  ]

  return (
    <div className="min-h-screen w-full bg-surface">
      <div className="mx-auto max-w-[1280px] overflow-hidden bg-surface">
        {/* NAV */}
        <header className="flex items-center justify-between px-5 py-4 sm:px-10">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium text-foreground md:flex">
            <a href="#top" className="text-foreground">Home</a>
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#why" className="transition-colors hover:text-foreground">Why Choose</a>
            <a href="#stories" className="transition-colors hover:text-foreground">Testimonials</a>
            <a href="#steps" className="transition-colors hover:text-foreground">Pricing</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <AppearanceSettings variant="inline" collapsed />
            <a href="/login" className="text-sm font-semibold text-foreground transition-colors hover:text-foreground">
              Sign in
            </a>
            <a
              href="#get-started"
              className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-transform hover:scale-[1.03]"
            >
              Get Started
            </a>
          </div>
        </header>

        {/* HERO */}
        <section
          id="top"
          className="relative flex min-h-[calc(100svh-4.25rem)] flex-col justify-center overflow-hidden px-5 py-8 text-center sm:px-10 sm:py-12"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-0"
            style={{
              background:
                "radial-gradient(60% 55% at 50% 0%, color-mix(in srgb, var(--brand-highlight) 18%, transparent) 0%, transparent 70%)",
            }}
          />
          <div className="pointer-events-none absolute -left-10 top-24 h-40 w-40 rounded-full bg-brand-lime/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 top-16 h-48 w-48 rounded-full bg-brand-lime/40 blur-3xl" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-foreground shadow-sm">
              <Sparkles className="h-3 w-3" /> The unified academic workspace
            </span>
            <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Unify Your Academic Workspace
              <br />
              Boost Learning Outcomes
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-foreground sm:text-base">
              Easily manage courses, assignments, and grading. Empower faculty and
              students with one beautifully simple platform built for institutions.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#get-started"
                className="w-full rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-brand-green/30 transition-transform hover:scale-[1.03] sm:w-auto"
              >
                Get Started Free
              </a>
              <a
                href="#features"
                className="w-full rounded-full border border-border bg-surface px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:border-border sm:w-auto"
              >
                Book a Demo
              </a>
            </div>
          </div>

          {/* floating pills */}
          <div className="pointer-events-none absolute left-6 top-40 hidden xl:block">
            <div className="-rotate-3"><Pill label="Students" /></div>
          </div>
          <div className="pointer-events-none absolute right-8 top-32 hidden xl:block">
            <div className="rotate-3"><Pill label="Faculty" /></div>
          </div>
          <div className="pointer-events-none absolute left-2 top-72 hidden xl:block">
            <div className="rotate-2"><Pill label="Admins" /></div>
          </div>
          <div className="pointer-events-none absolute right-4 top-72 hidden xl:block">
            <div className="-rotate-2"><Pill label="Institutions" /></div>
          </div>

        </section>

        <section aria-label="Platform preview" className="px-5 py-8 sm:px-10 sm:py-12">
          <DashboardMockup />
        </section>

        {/* TRUST BAR */}
        <section className="mt-10 border-t border-border px-5 py-8 sm:px-10">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 sm:flex-row">
            <p className="max-w-[170px] text-center text-xs leading-relaxed text-foreground sm:text-left">
              Empowering the world&apos;s leading academic institutions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {["Northgate University", "Askell Institute", "Lumen College", "Verdant Tech"].map((name) => (
                <Pill key={name} label={name} />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="px-5 py-16 text-center sm:px-10 sm:py-24">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            Unlock Premium Benefits With
            <br />
            Our Advanced Features.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-foreground">
            Unlock premium benefits with advanced features designed to scale your institution.
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={Layers}
              bg="var(--brand-primary)"
              title="Smart Course Organization"
              desc="Create, categorize and structure courses with ease using folders, modules and materials."
            >
              <div className="rounded-xl border border-border bg-surface p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-foreground">Total Courses</span>
                  <span className="rounded-md bg-surface px-1.5 text-[9px] font-semibold text-foreground">6</span>
                </div>
                <p className="text-lg font-bold text-foreground">105 Tasks</p>
                <div className="mt-2.5 space-y-2">
                  {[
                    ["Data Structures", 72, "var(--brand-primary)"],
                    ["Operating Systems", 54, "var(--brand-highlight)"],
                    ["Networks", 38, "var(--brand-action)"],
                    ["Databases", 24, "var(--brand-secondary)"],
                  ].map(([name, val, color]) => (
                    <div key={name as string} className="flex items-center gap-2">
                      <span className="w-20 shrink-0 truncate text-[9px] text-foreground">{name}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                        <div className="h-full rounded-full" style={{ width: `${val}%`, backgroundColor: color as string }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FeatureCard>

            <FeatureCard
              icon={Zap}
              bg="var(--brand-primary)"
              title="Automated Workflows"
              desc="Streamline grading and submissions with automated workflows, reminders and updates."
            >
              <div className="rounded-xl border border-border bg-surface p-3">
                <span className="text-[10px] font-semibold text-foreground">Assignment</span>
                <p className="mt-1 text-[11px] font-semibold text-foreground">Create grading & feedback</p>
                <div className="mt-2 flex items-center gap-2 rounded-lg bg-surface p-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-surface text-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[10px] text-foreground">Auto-publish grades on deadline</span>
                </div>
                <button className="mt-2.5 w-full rounded-lg bg-surface-muted py-1.5 text-[10px] font-semibold text-foreground">
                  Run Automation
                </button>
              </div>
            </FeatureCard>

            <FeatureCard
              icon={MessageSquare}
              bg="var(--brand-highlight)"
              title="Materials & Discussions"
              desc="Collaborate over course files, comments, announcements and threaded discussions."
              className="lg:row-span-2"
            >
              <div className="flex h-full flex-col rounded-xl border border-border bg-surface p-3">
                <span className="text-[10px] font-semibold text-foreground">Course Feed</span>
                <div className="mt-2 space-y-2.5">
                  {[
                    ["Henry Adams", "Posted a new material in ML", "var(--brand-primary)", "2m"],
                    ["Mia Reed", "Replied to the Database thread", "var(--brand-highlight)", "14m"],
                    ["Liam Parker", "Announced: Quiz moved to Friday", "var(--brand-action)", "1h"],
                    ["Emma Collins", "Uploaded Lecture 06 slides", "var(--brand-secondary)", "2h"],
                    ["Noah White", "Commented on your submission", "var(--brand-highlight)", "3h"],
                  ].map(([name, msg, color, time]) => (
                    <div key={name as string} className="flex items-start gap-2">
                      <Avatar initials={(name as string).split(" ").map((w) => w[0]).join("")} color={color as string} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] font-semibold text-foreground">{name}</p>
                        <p className="truncate text-[9px] text-foreground">{msg}</p>
                      </div>
                      <span className="text-[8px] text-foreground">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FeatureCard>

            <FeatureCard
              icon={BarChart3}
              bg="var(--brand-action)"
              title="Real-Time Progress Tracking"
              desc="Track deadlines, submissions and performance with real-time insights and detailed reports."
              className="lg:col-span-2"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-surface p-3">
                  <span className="text-[10px] font-semibold text-foreground">Project Overview</span>
                  <div className="mt-2 space-y-2">
                    {[
                      ["Machine Learning", "On track", 78, "var(--brand-primary)"],
                      ["Web Development", "In review", 52, "var(--brand-highlight)"],
                    ].map(([name, status, val, color]) => (
                      <div key={name as string}>
                        <div className="flex items-center justify-between text-[9px]">
                          <span className="font-medium text-foreground">{name}</span>
                          <span className="text-foreground">{status}</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface">
                          <div className="h-full rounded-full" style={{ width: `${val}%`, backgroundColor: color as string }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-3">
                  <span className="text-[10px] font-semibold text-foreground">Active Team</span>
                  <div className="mt-2 flex -space-x-2">
                    <Avatar initials="AS" color="var(--brand-primary)" />
                    <Avatar initials="RK" color="var(--brand-action)" />
                    <Avatar initials="MP" color="var(--brand-secondary)" />
                    <Avatar initials="NV" color="var(--brand-primary)" />
                    <Avatar initials="TP" color="var(--brand-highlight)" />
                  </div>
                  <div className="mt-2 rounded-lg bg-surface p-2">
                    <p className="text-[9px] text-foreground">Completion this week</p>
                    <p className="text-sm font-bold text-foreground">92%</p>
                  </div>
                </div>
              </div>
            </FeatureCard>
          </div>
        </section>

        {/* WHY CHOOSE / STATS */}
        <section id="why" className="px-5 pb-16 sm:px-10 sm:pb-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Institutions Choose ARRiSE Canvas
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-foreground">
              Trusted by teams to manage academics more efficiently. Designed to help
              institutions do their best work.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 items-start gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.value}
                className="relative flex flex-col justify-between rounded-2xl border border-border bg-gradient-to-b from-surface to-surface p-5"
                style={{ minHeight: 150 + (i % 2 === 0 ? 34 : 0), marginTop: i % 2 === 0 ? 0 : 24 }}
              >
                <span className="absolute right-3 top-3 grid h-4 w-4 place-items-center rounded-full bg-surface-muted">
                  <span className="h-1 w-1 rounded-full bg-surface" />
                </span>
                <p className="text-3xl font-bold text-foreground">{s.value}</p>
                <p className="mt-6 text-[11px] leading-relaxed text-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* STEPS */}
        <section id="steps" className="bg-surface px-5 py-16 sm:px-10 sm:py-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Get Started In Just 3 Easy Steps
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-foreground">
              Get started in just 3 easy steps with a guided onboarding experience
              designed for speed and simplicity.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl items-center gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-surface-muted to-background p-3 shadow-xl">
              <div className="overflow-hidden rounded-xl bg-surface">
                <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-muted" />
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </div>
                <div className="flex">
                  <div className="w-24 shrink-0 bg-surface p-2">
                    <div className="space-y-1.5">
                      {["Dashboard", "Courses", "Tasks", "Grades", "Reports", "Calendar"].map((t, i) => (
                        <div
                          key={t}
                          className={`rounded-md px-1.5 py-1 text-[8px] font-medium ${
                            i === 2 ? "bg-surface text-foreground" : "text-foreground"
                          }`}
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 p-3">
                    <p className="text-[10px] font-bold text-foreground">Task Board</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {["New Tasks", "Submitted"].map((c) => (
                        <div key={c} className="rounded-lg bg-surface p-1.5">
                          <p className="text-[8px] font-semibold text-foreground">{c}</p>
                          <div className="mt-1.5 space-y-1.5">
                            <div className="rounded-md bg-surface p-1.5 shadow-sm">
                              <div className="h-1 w-8 rounded bg-surface-muted/30" />
                              <div className="mt-1 h-1 w-full rounded bg-surface" />
                              <div className="mt-1 h-1 w-3/4 rounded bg-surface" />
                            </div>
                            <div className="rounded-md bg-surface p-1.5 shadow-sm">
                              <div className="h-1 w-6 rounded bg-brand-lime/30" />
                              <div className="mt-1 h-1 w-full rounded bg-surface" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {steps.map((step) => (
                <div
                  key={step.num}
                  className={`rounded-2xl border p-4 ${
                    step.highlight ? "border-border bg-surface shadow-md" : "border-border bg-surface"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-muted text-xs font-bold text-foreground">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-foreground">{step.desc}</p>
                      {step.highlight && (
                        <div className="mt-3 flex gap-2">
                          <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 text-[9px] font-medium text-foreground">
                            <CheckCircle2 className="h-2.5 w-2.5" /> Free trial
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 text-[9px] font-medium text-foreground">
                            <ShieldCheck className="h-2.5 w-2.5" /> No credit card
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUCCESS STORIES */}
        <section id="stories" className="px-5 py-16 text-center sm:px-10 sm:py-24">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            Real Results, Real Impact.
            <br />
            Our Success Stories
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-foreground">
            Real-world success stories showcasing growth, performance and productivity
            improvements across institutions.
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 text-left md:grid-cols-3">
            {[
              {
                quote:
                  "ARRiSE Canvas cut our grading turnaround in half and gave faculty a single place to work.",
                name: "Dr. Amelia Stone",
                role: "Dean, Northgate University",
                color: "var(--brand-primary)",
              },
              {
                quote:
                  "Students finally have clarity on deadlines and feedback. Engagement has never been higher.",
                name: "Prof. Daniel Cole",
                role: "Faculty, Askell Institute",
                color: "var(--brand-highlight)",
              },
              {
                quote:
                  "The analytics dashboard lets us spot at-risk students early and act before it is too late.",
                name: "Sara Nguyen",
                role: "Admin, Lumen College",
                color: "var(--brand-action)",
              },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex gap-0.5 text-brand-green">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-4 flex items-center gap-2.5">
                  <Avatar initials={t.name.split(" ").map((w) => w[0]).join("")} color={t.color} />
                  <div>
                    <p className="text-xs font-semibold text-foreground">{t.name}</p>
                    <p className="text-[10px] text-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="get-started" className="px-5 pb-16 sm:px-10 sm:pb-20">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-surface-muted to-background px-6 py-12 text-center sm:px-12">
            <h2 className="mx-auto max-w-xl text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              Ready to bring your institution onto one workspace?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-foreground/80">
              Join thousands of faculty and students already learning with ARRiSE Canvas.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#top"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-surface px-7 py-3 text-sm font-semibold text-foreground transition-transform hover:scale-[1.03] sm:w-auto"
              >
                Get Started Free <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="w-full rounded-full border border-border/40 px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface/10 sm:w-auto"
              >
                Explore Features
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-border px-5 py-8 sm:px-10">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
            <Logo />
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-foreground">
              <a href="#features" className="hover:text-foreground">Features</a>
              <a href="#why" className="hover:text-foreground">Why Choose</a>
              <a href="#steps" className="hover:text-foreground">Pricing</a>
              <a href="#stories" className="hover:text-foreground">Stories</a>
            </div>
            <p className="text-xs text-foreground">© 2026 ARRiSE Canvas</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

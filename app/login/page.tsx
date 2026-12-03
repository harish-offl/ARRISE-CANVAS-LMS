'use client'

import { useState, useTransition, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, BookOpen, Eye, EyeOff, GraduationCap, ShieldCheck, Users } from 'lucide-react'
import AppearanceSettings from '../appearance-settings'

type DemoRole = 'admin' | 'faculty' | 'hod' | 'student'

const roles: { value: DemoRole; label: string; icon: typeof ShieldCheck }[] = [
  { value: 'admin', label: 'Admin', icon: ShieldCheck },
  { value: 'faculty', label: 'Faculty', icon: BookOpen },
  { value: 'hod', label: 'HOD', icon: Users },
  { value: 'student', label: 'Student', icon: GraduationCap },
]

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<DemoRole>('student')
  const [showPassword, setShowPassword] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!email.trim() || !password.trim()) {
      setError('Enter an email and password to continue.')
      return
    }

    startTransition(() => router.replace(`/dashboard/${role}`))
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-surface px-4 py-6 sm:px-8 sm:py-8">
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-surface blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-brand-lime blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-[1040px] items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <AppearanceSettings variant="inline" collapsed />
      </div>

      <div className="relative mx-auto mt-6 grid min-h-[min(760px,calc(100vh-6rem))] w-full max-w-[1040px] overflow-hidden rounded-[28px] bg-surface shadow-[0_24px_80px_-32px_rgba(78,65,59,0.25)] lg:grid-cols-[1fr_0.92fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-surface-muted via-surface-muted to-background p-12 text-foreground lg:flex">
          <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full border border-border/10" />
          <div className="pointer-events-none absolute -right-10 top-32 h-44 w-44 rounded-full border border-border/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-surface/5" />

          <div className="relative flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-surface/15">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span className="text-xl font-bold tracking-tight">
              ARRiSE <span className="font-medium text-foreground/75">Canvas</span>
            </span>
          </div>

          <div className="relative max-w-md">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-foreground/70">
              Your learning space
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
              Everything you need to move learning forward.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-foreground/75">
              Pick up where you left off with your courses, assignments, and campus community.
            </p>
          </div>

          <div className="relative flex items-center gap-2 text-sm text-foreground/75">
            <ShieldCheck className="h-4 w-4" />
            A secure workspace for your institution
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14">
          <div className="w-full max-w-[390px]">
            <div className="mb-9 flex items-center gap-3 lg:hidden">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                ARRiSE <span className="font-medium text-foreground">Canvas</span>
              </span>
            </div>

            <p className="text-sm font-semibold text-foreground">Welcome back</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">Sign in to your account</h2>
            <p className="mt-2 text-sm leading-6 text-foreground">
              Choose a role and enter any email and password to preview its dashboard.
            </p>

            <form onSubmit={handleLogin} className="mt-8 space-y-5">
              <fieldset>
                <legend className="mb-2 block text-sm font-medium text-foreground">Continue as</legend>
                <div className="grid grid-cols-2 gap-2">
                  {roles.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={role === value}
                      onClick={() => setRole(value)}
                      className={`flex h-11 items-center gap-2 rounded-xl border border-border px-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                        role === value
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-surface text-foreground hover:bg-surface'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@institution.edu"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground hover:border-border focus:border-border focus:ring-2 focus:ring-focus-ring"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-foreground">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    className="h-12 w-full rounded-xl border border-border bg-surface px-4 pr-12 text-sm text-foreground outline-none transition placeholder:text-muted-foreground hover:border-border focus:border-border focus:ring-2 focus:ring-focus-ring"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 grid w-12 place-items-center text-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-focus-ring"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="flex h-12 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-brand-green/20 transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? 'Opening demo…' : `Continue as ${roles.find(({ value }) => value === role)?.label}`}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-foreground">
              Demo mode · Credentials are not checked or stored.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

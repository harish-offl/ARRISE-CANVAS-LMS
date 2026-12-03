'use client'

import { useState } from 'react'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function getMonthDays(month: Date) {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1)
  const startOffset = firstDay.getDay()

  return Array.from(
    { length: 42 },
    (_, index) => new Date(month.getFullYear(), month.getMonth(), index - startOffset + 1),
  )
}

function sameDay(left: Date, right: Date) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  )
}

function changeMonth(month: Date, amount: number) {
  return new Date(month.getFullYear(), month.getMonth() + amount, 1)
}

export default function CalendarPage() {
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(2026, 11, 1))
  const [selectedDate, setSelectedDate] = useState(() => new Date(2026, 11, 3))
  const monthDays = getMonthDays(visibleMonth)
  const monthLabel = new Intl.DateTimeFormat('en', {
    month: 'long',
    year: 'numeric',
  }).format(visibleMonth)
  const selectedDateLabel = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(selectedDate)
  const isSelectedDateInMonth =
    selectedDate.getMonth() === visibleMonth.getMonth() &&
    selectedDate.getFullYear() === visibleMonth.getFullYear()

  function navigateMonth(amount: number) {
    const nextMonth = changeMonth(visibleMonth, amount)
    setVisibleMonth(nextMonth)
    setSelectedDate(
      new Date(
        nextMonth.getFullYear(),
        nextMonth.getMonth(),
        Math.min(selectedDate.getDate(), new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0).getDate()),
      ),
    )
  }

  function selectDate(date: Date) {
    setSelectedDate(date)
    setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1))
  }

  function goToToday() {
    const today = new Date()
    setVisibleMonth(new Date(today.getFullYear(), today.getMonth(), 1))
    setSelectedDate(today)
  }

  return (
    <section aria-labelledby="calendar-title" className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-secondary-text">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            <span>Plan your learning</span>
          </div>
          <h2 id="calendar-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Calendar
          </h2>
          <p className="mt-1 text-sm text-secondary-text">
            Keep track of assignment dates and course activities.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToToday}
            className="h-10 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-foreground transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            Today
          </button>
          <div className="flex items-center rounded-lg border border-border bg-surface">
            <button
              type="button"
              aria-label="Previous year"
              onClick={() => navigateMonth(-12)}
              className="grid h-10 w-9 place-items-center rounded-l-lg text-secondary-text transition hover:bg-surface-muted hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => navigateMonth(-1)}
              className="grid h-10 w-9 place-items-center border-l border-border text-secondary-text transition hover:bg-surface-muted hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => navigateMonth(1)}
              className="grid h-10 w-9 place-items-center border-l border-border text-secondary-text transition hover:bg-surface-muted hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next year"
              onClick={() => navigateMonth(12)}
              className="grid h-10 w-9 place-items-center rounded-r-lg border-l border-border text-secondary-text transition hover:bg-surface-muted hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              <ChevronsRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section
          aria-label={`${monthLabel} calendar`}
          className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface"
        >
          <div className="flex min-h-16 items-center justify-between border-b border-border px-4 sm:px-6">
            <h3 className="text-base font-semibold">{monthLabel}</h3>
            <span className="text-xs text-secondary-text">
              {isSelectedDateInMonth ? '1 selected day' : 'Select a day'}
            </span>
          </div>

          <div className="grid grid-cols-7 border-b border-border bg-surface-muted/40">
            {weekdays.map((weekday) => (
              <div
                key={weekday}
                className="py-3 text-center text-xs font-medium text-secondary-text"
              >
                {weekday}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {monthDays.map((date) => {
              const isCurrentMonth = date.getMonth() === visibleMonth.getMonth()
              const isSelected = sameDay(date, selectedDate)

              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  aria-label={new Intl.DateTimeFormat('en', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  }).format(date)}
                  aria-pressed={isSelected}
                  onClick={() => selectDate(date)}
                  className={`relative flex min-h-14 items-start justify-center border-b border-r border-border/70 p-2 text-sm transition hover:bg-surface-muted focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-focus-ring sm:min-h-20 sm:justify-start sm:p-3 ${
                    isSelected
                      ? 'bg-primary/10 font-semibold text-foreground'
                      : isCurrentMonth
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full ${
                      isSelected ? 'bg-primary text-primary-foreground' : ''
                    }`}
                  >
                    {date.getDate()}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <aside className="flex flex-col gap-5">
          <section className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
              Selected day
            </p>
            <h3 className="mt-2 text-lg font-semibold">{selectedDateLabel}</h3>
            <div className="mt-5 rounded-xl bg-surface-muted/50 px-4 py-6 text-center">
              <CalendarDays className="mx-auto h-6 w-6 text-muted-foreground" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium">Nothing scheduled</p>
              <p className="mt-1 text-xs leading-5 text-secondary-text">
                Events for this day will appear here.
              </p>
            </div>
          </section>

          <section aria-labelledby="calendar-legend-title" className="rounded-2xl border border-border bg-surface p-5">
            <h3 id="calendar-legend-title" className="text-sm font-semibold">
              Calendar legend
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-secondary-text">
              <li className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-warning" aria-hidden="true" />
                Assignment due
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
                Assignment opens
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-info" aria-hidden="true" />
                Discussion / poll
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </section>
  )
}

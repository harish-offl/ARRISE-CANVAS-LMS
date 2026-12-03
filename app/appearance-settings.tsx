'use client'

import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { Check, ChevronDown, Monitor, Moon, Sun } from 'lucide-react'

const STORAGE_KEY = 'arrise-canvas-appearance'
const APPEARANCE_CHANGE_EVENT = 'arrise-canvas-appearance-change'

type Appearance = 'system' | 'light' | 'dark'

let inMemoryAppearance: Appearance | null = null

const options: { value: Appearance; label: string; Icon: typeof Sun }[] = [
  { value: 'system', label: 'System', Icon: Monitor },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
]

function isAppearance(value: string | null): value is Appearance {
  return value === 'system' || value === 'light' || value === 'dark'
}

function applyAppearance(appearance: Appearance) {
  const isDark =
    appearance === 'dark' ||
    (appearance === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  document.documentElement.classList.toggle('dark', isDark)
  document.documentElement.dataset.theme = appearance
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
}

function readAppearance(): Appearance {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isAppearance(stored) ? stored : inMemoryAppearance ?? 'light'
  } catch (error) {
    console.error('Could not read the saved ARRiSE Canvas appearance.', error)
    return inMemoryAppearance ?? 'light'
  }
}

function saveAppearance(appearance: Appearance) {
  inMemoryAppearance = appearance
  try {
    window.localStorage.setItem(STORAGE_KEY, appearance)
  } catch (error) {
    console.error('Could not save the ARRiSE Canvas appearance.', error)
  }
  window.dispatchEvent(new Event(APPEARANCE_CHANGE_EVENT))
}

function subscribeToAppearance(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(APPEARANCE_CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(APPEARANCE_CHANGE_EVENT, onChange)
  }
}

function getServerAppearance(): Appearance {
  return 'light'
}

type AppearanceSettingsProps = {
  variant?: 'floating' | 'sidebar' | 'inline'
  collapsed?: boolean
}

export default function AppearanceSettings({
  variant = 'floating',
  collapsed = false,
}: AppearanceSettingsProps) {
  const appearance = useSyncExternalStore(
    subscribeToAppearance,
    readAppearance,
    getServerAppearance,
  )
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    applyAppearance(appearance)

    const systemPreference = window.matchMedia('(prefers-color-scheme: dark)')
    const updateSystemAppearance = () => {
      if (appearance === 'system') {
        applyAppearance('system')
      }
    }

    systemPreference.addEventListener('change', updateSystemAppearance)
    return () => systemPreference.removeEventListener('change', updateSystemAppearance)
  }, [appearance])

  function chooseAppearance(nextAppearance: Appearance) {
    setOpen(false)
    applyAppearance(nextAppearance)
    saveAppearance(nextAppearance)
  }

  return (
    <div
      className={
        variant === 'sidebar'
          ? 'mt-auto border-t border-sidebar-border px-2 py-2'
          : variant === 'inline'
            ? 'relative z-[70]'
            : 'fixed bottom-4 right-4 z-[70]'
      }
    >
      <div
        id="appearance-settings-panel"
        role="dialog"
        aria-labelledby="appearance-settings-title"
        hidden={!open}
        className={
          variant === 'sidebar'
            ? 'mb-2 w-full rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-xl'
            : variant === 'inline'
              ? 'absolute right-0 top-full z-[70] mt-2 w-72 rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-xl'
            : 'mb-2 w-72 rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-xl'
        }
      >
        <h2 id="appearance-settings-title" className="text-sm font-semibold">
          Appearance
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Choose how ARRiSE Canvas looks on this device.
        </p>
        <div role="group" aria-label="Color theme" className="mt-4 grid grid-cols-3 gap-2">
          {options.map(({ value, label, Icon }) => {
            const selected = appearance === value
            return (
              <button
                key={value}
                type="button"
                aria-pressed={selected}
                onClick={() => chooseAppearance(value)}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                  selected
                    ? 'border-primary bg-surface-muted text-foreground'
                    : 'border-border bg-surface-elevated text-secondary-text hover:bg-surface-muted'
                }`}
              >
                <span className="flex w-full items-center justify-center gap-1">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                </span>
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <button
        type="button"
        aria-controls="appearance-settings-panel"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={
          variant === 'sidebar'
            ? `flex h-10 w-full items-center ${collapsed ? 'justify-center' : 'justify-between'} rounded-md px-3 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-surface-selected hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring`
            : variant === 'inline'
              ? `flex h-10 items-center ${collapsed ? 'justify-center' : 'gap-2'} rounded-lg border border-border bg-surface px-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring`
              : 'flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-foreground shadow-lg transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
        }
        aria-label={collapsed ? 'Appearance settings' : undefined}
        title={collapsed ? 'Appearance' : undefined}
      >
        <Sun className="h-4 w-4 dark:hidden" aria-hidden="true" />
        <Moon className="hidden h-4 w-4 dark:block" aria-hidden="true" />
        {!collapsed && <span>Appearance</span>}
        {!collapsed && (
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  )
}

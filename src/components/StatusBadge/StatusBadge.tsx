import type { EventStatus } from '../../types/Event'
import { EVENT_STATUSES } from '../../types/Event'
import { formatEventStatusLabel } from '../../i18n/formatters'
import { readCssColor } from '../../theme'
import { allowedStatusesForDate } from '../../utils/eventValidation'

/** Alinhado com --color-primary em globals.css */
export const PRIMARY_COLOR = '#2563eb'

const STATUS_STYLE_VARS: Record<EventStatus, { background: string; color: string; dot: string }> = {
  planned: {
    background: '--color-status-planned-bg',
    color: '--color-status-planned-fg',
    dot: '--color-status-planned-dot',
  },
  confirmed: {
    background: '--color-status-confirmed-bg',
    color: '--color-status-confirmed-fg',
    dot: '--color-status-confirmed-dot',
  },
  completed: {
    background: '--color-status-completed-bg',
    color: '--color-status-completed-fg',
    dot: '--color-status-completed-dot',
  },
  missed: {
    background: '--color-status-missed-bg',
    color: '--color-status-missed-fg',
    dot: '--color-status-missed-dot',
  },
  cancelled: {
    background: '--color-status-cancelled-bg',
    color: '--color-status-cancelled-fg',
    dot: '--color-status-cancelled-dot',
  },
}

export function statusDotColor(status: EventStatus): string {
  const dotVar = STATUS_STYLE_VARS[status].dot
  return readCssColor(dotVar, PRIMARY_COLOR)
}

type StatusBadgeProps = {
  status: EventStatus
  label?: string
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const vars = STATUS_STYLE_VARS[status]
  const displayLabel = label ?? formatEventStatusLabel(status)

  return (
    <span
      className="inline-flex rounded-full px-2.5 py-0.5 text-sm font-semibold"
      style={{
        backgroundColor: `var(${vars.background})`,
        color: `var(${vars.color})`,
      }}
    >
      {displayLabel}
    </span>
  )
}

type StatusSelectProps = {
  status: EventStatus
  date: Date
  label: string
  onChange: (status: EventStatus) => void
}

export function StatusSelect({ status, date, label, onChange }: StatusSelectProps) {
  const vars = STATUS_STYLE_VARS[status]
  const allowed = allowedStatusesForDate(date)
  // The current status stays listed even where the date no longer allows it,
  // or the select would show another one than the race has.
  const options = EVENT_STATUSES.filter((option) => option === status || allowed.includes(option))

  return (
    // The native arrow hugs the border, inside the pill's rounded end.
    <span className="relative inline-flex items-center">
      <select
        aria-label={label}
        value={status}
        onChange={(event) => onChange(event.target.value as EventStatus)}
        className="cursor-pointer appearance-none rounded-full py-0.5 ps-2.5 pe-6 text-sm font-semibold"
        style={{
          backgroundColor: `var(${vars.background})`,
          color: `var(${vars.color})`,
        }}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-surface text-foreground">
            {formatEventStatusLabel(option)}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="pointer-events-none absolute end-2 h-3 w-3"
        style={{ color: `var(${vars.color})` }}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  )
}

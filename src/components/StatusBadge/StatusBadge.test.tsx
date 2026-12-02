import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { EventStatus } from '../../types/Event'
import { StatusSelect } from './StatusBadge'

afterEach(cleanup)

const DAY = 24 * 60 * 60 * 1000

function offered(status: EventStatus, date: Date): string[] {
  render(<StatusSelect status={status} date={date} label="Estado" onChange={vi.fn()} />)
  return screen.getAllByRole('option').map((option) => (option as HTMLOptionElement).value)
}

describe('StatusSelect', () => {
  it('offers a race ahead only the statuses its date allows', () => {
    expect(offered('planned', new Date(Date.now() + 7 * DAY))).toEqual([
      'planned',
      'confirmed',
      'cancelled',
    ])
  })

  it('keeps a status the date no longer allows, so the select shows what the race has', () => {
    // Planned yesterday: the switch to missed waits out its grace days.
    expect(offered('planned', new Date(Date.now() - DAY))).toEqual([
      'planned',
      'confirmed',
      'completed',
      'missed',
      'cancelled',
    ])
    expect(screen.getByRole('combobox')).toHaveValue('planned')
  })
})

import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Event } from '../../types/Event'
import { saveRaceWeather } from '../../services/raceWeather'
import { RaceWeather } from './RaceWeather'

vi.mock('../../services/raceWeather', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../services/raceWeather')>()),
  saveRaceWeather: vi.fn().mockResolvedValue(undefined),
}))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.mocked(saveRaceWeather).mockClear()
})

const conditions = {
  day: '2026-04-12',
  latitude: 38.72,
  longitude: -9.14,
  condition: 'rain' as const,
  temperatureLow: 12.9,
  temperatureHigh: 17.6,
  dewPoint: 11,
  precipitation: 7.8,
  windSpeed: 21.4,
}

function raceRun(overrides: Partial<Event> = {}): Event {
  return {
    id: 'e1',
    name: 'Meia Maratona do Tejo',
    date: new Date(2026, 3, 12),
    realDistance: 21.1,
    eventType: 'half_marathon',
    location: 'Lisboa',
    locationLat: 38.72,
    locationLng: -9.14,
    status: 'completed',
    ...overrides,
  } as Event
}

describe('RaceWeather', () => {
  it('shows the stored conditions without asking the archive again', () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    render(<RaceWeather event={raceRun({ weather: conditions })} />)

    expect(screen.getByText('13–18 °C')).toBeInTheDocument()
    expect(screen.getByText('Chuva: 7,8 mm · Vento: 21 km/h · Ponto de orvalho: 11 °C')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('reads and keeps the conditions of a race that has none', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          daily: {
            weather_code: [61],
            temperature_2m_min: [12.9],
            temperature_2m_max: [17.6],
            dew_point_2m_mean: [11],
            precipitation_sum: [7.8],
            wind_speed_10m_max: [21.4],
          },
        }),
      }),
    )

    render(<RaceWeather event={raceRun()} />)

    expect(await screen.findByText('13–18 °C')).toBeInTheDocument()
    expect(saveRaceWeather).toHaveBeenCalledWith('e1', conditions)
  })
})

import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Event } from '../../types/Event'
import type { EventTrack } from '../../types/EventTrack'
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

    render(<RaceWeather event={raceRun({ weather: conditions })} track={null} />)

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

    render(<RaceWeather event={raceRun()} track={null} />)

    expect(await screen.findByText('13–18 °C')).toBeInTheDocument()
    expect(saveRaceWeather).toHaveBeenCalledWith('e1', conditions)
  })

  it('reads the hours an uploaded track covers, from where it started', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        hourly: {
          weather_code: [1, 3, 3, 1],
          temperature_2m: [13, 14.2, 15.3, 18],
          dew_point_2m: [4.4, 4.8, 5, 5],
          precipitation: [0, 0, 0.2, 0],
          wind_speed_10m: [23.8, 30.8, 28, 20],
        },
      }),
    })
    vi.stubGlobal('fetch', fetchMock)
    const track = {
      startedAt: new Date('2026-04-12T08:37:12Z'),
      elapsedSeconds: 6000,
      route: [{ lat: 38.69, lon: -9.21 }],
    } as EventTrack

    render(<RaceWeather event={raceRun({ weather: conditions })} track={track} />)

    expect(await screen.findByText('13–15 °C')).toBeInTheDocument()
    expect(screen.getByText(/^Das \d{2}:\d{2} às \d{2}:\d{2}, durante a prova\./)).toBeInTheDocument()
    const params = new URL(fetchMock.mock.calls[0][0] as string).searchParams
    expect(params.get('latitude')).toBe('38.69')
  })
})

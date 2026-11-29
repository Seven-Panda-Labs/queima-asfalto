import '@testing-library/jest-dom/vitest'
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Event } from '../../types/Event'
import { WeatherForecast } from './WeatherForecast'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function tomorrow(): Event {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return {
    id: 'e1',
    name: 'Corrida do Tejo',
    date,
    realDistance: 10,
    eventType: 'km_10',
    location: 'Lisboa',
    locationLat: 38.72,
    locationLng: -9.14,
    status: 'confirmed',
  } as Event
}

describe('WeatherForecast', () => {
  it('shows the day as low to high, with rain and wind', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          daily: {
            weather_code: [61],
            temperature_2m_min: [9.8],
            temperature_2m_max: [14.3],
            precipitation_probability_max: [70],
            wind_speed_10m_max: [22.4],
          },
        }),
      }),
    )

    render(<WeatherForecast event={tomorrow()} />)

    expect(await screen.findByText('10–14 °C')).toBeInTheDocument()
    expect(screen.getByText('Chuva')).toBeInTheDocument()
    expect(screen.getByText('Probabilidade de chuva: 70% · Vento: 22 km/h')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Open-Meteo/ })).toHaveAttribute(
      'href',
      'https://open-meteo.com/',
    )
  })

  it('leaves the block out when the forecast cannot be read', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    vi.stubGlobal('fetch', fetchMock)

    const { container } = render(<WeatherForecast event={tomorrow()} />)

    await act(() => fetchMock.mock.results[0].value.catch(() => {}))
    expect(container).toBeEmptyDOMElement()
  })
})

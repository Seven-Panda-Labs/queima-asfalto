import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Event } from '../../types/Event'
import type { EventTrack } from '../../types/EventTrack'
import { resolveIntlLocale } from '../../i18n/locale'
import { raceWeatherQuery, saveRaceWeather } from '../../services/raceWeather'
import {
  fetchRaceWeather,
  raceWeatherAnswers,
  type RaceWeather as Conditions,
  type RaceWeatherQuery,
} from '../../../shared/weather/raceWeather'
import { WeatherCard } from './WeatherCard'

function answering(weather: Conditions | null | undefined, query: RaceWeatherQuery | null) {
  return weather && query && raceWeatherAnswers(weather, query) ? weather : null
}

/** The conditions a race was run in, read from the archive the first time the owner opens it. */
export function RaceWeather({ event, track }: { event: Event; track: EventTrack | null }) {
  const { t, i18n } = useTranslation()
  const [read, setRead] = useState<Conditions | null>(null)
  const query = raceWeatherQuery(event, track)
  const conditions = answering(event.weather, query) ?? answering(read, query)

  useEffect(() => {
    const query = raceWeatherQuery(event, track)
    if (!query || answering(event.weather, query) || answering(read, query)) return

    let cancelled = false
    fetchRaceWeather(query)
      .then((weather) => {
        if (!weather || cancelled) return
        setRead(weather)
        return saveRaceWeather(event.id, weather)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [event, track, read])

  if (!conditions) return null

  const precipitation = new Intl.NumberFormat(resolveIntlLocale(i18n.language), {
    maximumFractionDigits: 1,
  }).format(conditions.precipitation)
  const details = [
    t('raceWeather.precipitation', { value: precipitation }),
    t('weatherForecast.wind', { speed: Math.round(conditions.windSpeed) }),
    t('raceWeather.dewPoint', { value: Math.round(conditions.dewPoint) }),
  ]

  return (
    <WeatherCard
      title={t('raceWeather.title')}
      weather={conditions}
      details={details.join(' · ')}
    />
  )
}

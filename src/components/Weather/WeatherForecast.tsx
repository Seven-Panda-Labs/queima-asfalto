import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Event } from '../../types/Event'
import { daysUntilEvent } from '../../utils/nextEvent'
import {
  fetchWeatherForecast,
  type WeatherForecast as Forecast,
} from '../../services/weatherForecast'
import { WeatherCard } from './WeatherCard'

/** Past a week the models disagree enough that the numbers are only a trend. */
const TREND_AFTER_DAYS = 7

/**
 * The race day's weather, while Open-Meteo can forecast it.
 *
 * A forecast that cannot be read (offline, rate limited) leaves the block out
 * rather than showing an error: nothing on the page depends on it.
 */
export function WeatherForecast({ event }: { event: Event }) {
  const { t } = useTranslation()
  const [forecast, setForecast] = useState<Forecast | null>(null)

  useEffect(() => {
    let cancelled = false
    fetchWeatherForecast(event)
      .then((result) => {
        if (!cancelled) setForecast(result)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [event])

  if (!forecast) return null

  const details = [
    forecast.precipitationProbability !== null
      ? t('weatherForecast.rain', { percent: forecast.precipitationProbability })
      : null,
    t('weatherForecast.wind', { speed: Math.round(forecast.windSpeed) }),
  ]

  return (
    <WeatherCard
      title={t('weatherForecast.title')}
      weather={forecast}
      details={details.filter(Boolean).join(' · ')}
      note={daysUntilEvent(event.date) > TREND_AFTER_DAYS ? t('weatherForecast.trend') : undefined}
    />
  )
}

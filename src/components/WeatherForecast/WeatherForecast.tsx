import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Event } from '../../types/Event'
import { daysUntilEvent } from '../../utils/nextEvent'
import {
  fetchWeatherForecast,
  type WeatherCondition,
  type WeatherForecast as Forecast,
} from '../../services/weatherForecast'
import { ExternalLinkIcon } from '../icons/actionIcons'

const CONDITION_EMOJI: Record<WeatherCondition, string> = {
  clear: '☀️',
  partlyCloudy: '⛅',
  cloudy: '☁️',
  fog: '🌫️',
  drizzle: '🌦️',
  rain: '🌧️',
  snow: '🌨️',
  thunderstorm: '⛈️',
}

/** Past a week the models disagree enough that the numbers are only a trend. */
const TREND_AFTER_DAYS = 7

function formatTemperature({ temperatureLow, temperatureHigh }: Forecast): string {
  const low = Math.round(temperatureLow)
  const high = Math.round(temperatureHigh)
  return low === high ? `${high} °C` : `${low}–${high} °C`
}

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

  const scope =
    forecast.startTime === undefined
      ? t('weatherForecast.wholeDay')
      : t('weatherForecast.atHour', { time: forecast.startTime })

  return (
    <section className="mt-6 rounded-lg border border-border bg-surface p-5">
      <h2 className="text-lg font-semibold text-foreground">{t('weatherForecast.title')}</h2>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-3xl leading-none" aria-hidden>
          {CONDITION_EMOJI[forecast.condition]}
        </span>
        <span className="font-display text-3xl leading-none tracking-wide text-foreground">
          {formatTemperature(forecast)}
        </span>
        <span className="text-sm text-muted">
          {t(`weatherForecast.conditions.${forecast.condition}`)}
        </span>
      </p>
      <p className="mt-2 text-sm text-foreground">
        {forecast.precipitationProbability !== null
          ? `${t('weatherForecast.rain', { percent: forecast.precipitationProbability })} · `
          : null}
        {t('weatherForecast.wind', { speed: Math.round(forecast.windSpeed) })}
      </p>
      <p className="mt-3 text-xs text-muted">
        {scope}
        {daysUntilEvent(event.date) > TREND_AFTER_DAYS ? ` ${t('weatherForecast.trend')}` : null}{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:text-primary-hover"
        >
          {t('weatherForecast.source')}
          <ExternalLinkIcon />
        </a>
      </p>
    </section>
  )
}

import { useTranslation } from 'react-i18next'
import type { WeatherCondition } from '../../../shared/weather/raceWeather'
import { resolveIntlLocale } from '../../i18n/locale'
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

type CardWeather = {
  startTime?: string
  startedAt?: string
  finishedAt?: string
  condition: WeatherCondition
  temperatureLow: number
  temperatureHigh: number
}

export function WeatherCard({
  title,
  weather,
  details,
  note,
}: {
  title: string
  weather: CardWeather
  details: string
  note?: string
}) {
  const { t, i18n } = useTranslation()
  const low = Math.round(weather.temperatureLow)
  const high = Math.round(weather.temperatureHigh)
  const clock = (instant: string) =>
    new Intl.DateTimeFormat(resolveIntlLocale(i18n.language), {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(instant))
  const scope =
    weather.startedAt && weather.finishedAt
      ? t('weatherForecast.between', {
          start: clock(weather.startedAt),
          finish: clock(weather.finishedAt),
        })
      : weather.startTime === undefined
        ? t('weatherForecast.wholeDay')
        : t('weatherForecast.atHour', { time: weather.startTime })

  return (
    <section className="mt-6 rounded-lg border border-border bg-surface p-5">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-3xl leading-none" aria-hidden>
          {CONDITION_EMOJI[weather.condition]}
        </span>
        <span className="font-display text-3xl leading-none tracking-wide text-foreground">
          {low === high ? `${high} °C` : `${low}–${high} °C`}
        </span>
        <span className="text-sm text-muted">
          {t(`weatherForecast.conditions.${weather.condition}`)}
        </span>
      </p>
      <p className="mt-2 text-sm text-foreground">{details}</p>
      <p className="mt-3 text-xs text-muted">
        {scope}
        {note ? ` ${note}` : null}{' '}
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

import { useTranslation } from 'react-i18next'
import { Bar } from 'react-chartjs-2'
import './chartConfig'
import { useTheme } from '../../contexts/ThemeContext'
import { resolveIntlLocale } from '../../i18n/locale'

type Bucket = { races: number; averageDelta: number | null }

type FormDeltaChartProps<T extends Bucket> = {
  labels: string[]
  buckets: T[]
  best: T | null
  worst: T | null
}

/** Buckets with no races stay empty rather than zero: zero would claim a form there is no data for. */
export function FormDeltaChart<T extends Bucket>({ labels, buckets, best, worst }: FormDeltaChartProps<T>) {
  const { t, i18n } = useTranslation()
  const { effectiveTheme } = useTheme()

  const points = new Intl.NumberFormat(resolveIntlLocale(i18n.language), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
    signDisplay: 'exceptZero',
  })

  const data = {
    labels,
    datasets: [
      {
        label: t('analysis.formDeltaAxis'),
        data: buckets.map((bucket) => bucket.averageDelta),
        backgroundColor: buckets.map((bucket) =>
          bucket === best ? '#10B981' : bucket === worst ? '#EF4444' : '#94A3B8',
        ),
        borderRadius: 4,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context: { dataIndex: number }) => {
            const bucket = buckets[context.dataIndex]
            if (!bucket || bucket.averageDelta === null) return t('analysis.seasonalityNoRaces')
            return [
              t('analysis.formDeltaTooltip', { delta: points.format(bucket.averageDelta) }),
              t('analysis.tooltipRaces', { count: bucket.races }),
            ]
          },
        },
      },
    },
    scales: {
      y: {
        title: { display: true, text: t('analysis.formDeltaAxis') },
        ticks: { callback: (value: string | number) => points.format(Number(value)) },
      },
    },
  }

  return (
    <div className="h-56 w-full sm:h-64">
      <Bar key={effectiveTheme} data={data} options={options} />
    </div>
  )
}

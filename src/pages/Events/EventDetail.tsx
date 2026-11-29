import { lazy, Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { personalRecordRowClass } from '../../components/PersonalRecordIndicator/PersonalRecordIndicator'
import { MilestoneBand, RaceCelebration } from '../../components/RaceMilestones'
import { VerifiedResultIndicator } from '../../components/VerifiedResultIndicator/VerifiedResultIndicator'
import { StatusBadge } from '../../components/StatusBadge'
import { OutcomeReasonPrompt } from '../../components/OutcomeReasonPrompt'
import { AnchorToggle } from '../../components/AnchorToggle'
import { SeasonNotes } from '../../components/SeasonNotes'
import { EventMediaGallery } from '../../components/EventMediaGallery/EventMediaGallery'
import { EventMediaUpload } from '../../components/EventMediaUpload/EventMediaUpload'
import { EventTrackSection } from '../../components/EventTrack'
import { CourseHistory } from '../../components/CourseHistory'
import { RaceProjection } from '../../components/RaceProjection'
import { RaceWeather, WeatherForecast } from '../../components/Weather'
import { OfficialResultsLookup } from '../../components/OfficialResultsLookup/OfficialResultsLookup'
import { EventResultEditor } from '../../components/EventResultEditor'
import { ExternalLinkIcon, PencilIcon } from '../../components/icons/actionIcons'
import { PageShell } from '../../components/PageShell/PageShell'
import { FinishFlagIcon, RoadIcon, StatStrip, StopwatchIcon } from '../../components/StatStrip'
import { SharedDataLoading } from '../../components/SharedDataLoading/SharedDataLoading'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { useBucketList } from '../../hooks/useBucketList'
import { useRaceEntries } from '../../hooks/useRaceEntries'
import { useRaces } from '../../hooks/useRaces'
import { useEventSites } from '../../hooks/useOfficialSites'
import { IdentifyInCatalog } from './IdentifyInCatalog'
import { useEventMedia } from '../../hooks/useEventMedia'
import { useEventTrack } from '../../hooks/useEventTrack'
import { useEvents } from '../../hooks/useEvents'
import { useGoals } from '../../hooks/useGoals'
import { usePerformanceGoals } from '../../hooks/usePerformanceGoals'
import { useSharedEvents } from '../../hooks/useSharedEvents'
import { useShares } from '../../hooks/useShares'
import { deleteEventMedia, uploadEventMediaFiles } from '../../services/eventMedia'
import { getEvent } from '../../services/events'
import type { Event } from '../../types/Event'
import type { RaceEntry } from '../../types/RaceEntry'
import type { EventMedia } from '../../types/EventMedia'
import type { MediaValidationErrorCode } from '../../utils/mediaValidation'
import { formatEventTypeLabel } from '../../types/Goal'
import { formatClassificationDisplay } from '../../utils/classification'
import { needsOutcomeReason, offersNextEdition } from '../../domain/outcomeReasons'
import { isAnchorFor } from '../../domain/seasonAnchors'
import { isKnownParkrun } from '../../domain/parkrunEvent'
import { buildSeasonBoard } from '../../domain/seasonBoard'
import { nextAttemptYear, nextSeasonAttempt } from '../../domain/raceEntryRollover'
import { formatDatePt, isFutureDate } from '../../utils/date'
import {
  computeRaceMilestones,
  durableMilestones,
  type RaceMilestone,
} from '../../domain/raceMilestones'
import { markMilestonesSeen, unseenMilestones } from '../../utils/celebrationSeen'
import { buildCourseComparison } from '../../utils/analytics/course'
import { projectRaceTime, racesPreparing } from '../../utils/analytics/racePrediction'
import { canRecoverEventToBucketList, eventToBucketListItem } from '../../utils/eventToBucketList'
import { eventHasCoordinates } from '../../services/eventGeocoding'
import { forecastAvailable } from '../../services/weatherForecast'
import { raceWeatherQuery } from '../../services/raceWeather'
import {
  hasEventsAccess,
  hasSharedResultsAccess,
} from '../../../shared/shares/permissions'
import {
  eventLinkState,
  getEventDetailReturnTo,
  parseOwnerSearchParam,
  type EventDetailState,
} from '../../utils/eventNavigation'

const EventLocationMap = lazy(() =>
  import('../../components/EventMap').then((module) => ({ default: module.EventLocationMap })),
)

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-border py-3 last:border-b-0 sm:flex-row sm:items-start sm:gap-4">
      <dt className="w-36 shrink-0 text-sm font-semibold text-muted">{label}</dt>
      <dd className="text-sm text-foreground">{children}</dd>
    </div>
  )
}

export function EventDetail() {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user } = useAuth()
  const toast = useToast()
  const [editingResult, setEditingResult] = useState(
    () => searchParams.get('resultado') === 'editar',
  )
  const [editingOutcome, setEditingOutcome] = useState(false)
  const [celebration, setCelebration] = useState<RaceMilestone[] | null>(null)
  const { shares } = useShares()
  const { allEvents, loading: eventsLoading, removeEvent } = useEvents()
  const { addItem, items: bucketListItems } = useBucketList()
  const { entries: raceEntries, addEntry } = useRaceEntries()
  const { races } = useRaces()
  const { allGoals: goals } = useGoals()
  const { allGoals: performanceGoals } = usePerformanceGoals()

  const requestedOwnerId = parseOwnerSearchParam(searchParams)
  const activeShare = useMemo(
    () =>
      shares.received.find(
        (share) =>
          share.status === 'active' &&
          share.ownerId === requestedOwnerId &&
          (hasEventsAccess(share.permissions.events) ||
            hasSharedResultsAccess(share.permissions.events)),
      ),
    [requestedOwnerId, shares.received],
  )
  const sharedOwnerId = activeShare?.ownerId ?? null
  const isSharedView = sharedOwnerId !== null
  const sharedEvents = useSharedEvents(sharedOwnerId)
  const hideResults = sharedEvents.permissions?.events === 'read_no_results'
  const ownerLabel = useMemo(() => {
    if (!sharedOwnerId) return ''
    const share = shares.received.find(
      (entry) => entry.ownerId === sharedOwnerId && entry.status === 'active',
    )
    return share?.ownerDisplayName?.trim() || sharedEvents.ownerDisplayName || ''
  }, [sharedOwnerId, shares.received, sharedEvents.ownerDisplayName])

  const {
    items: mediaItems,
    loading: mediaLoading,
    error: mediaError,
    count: mediaCount,
    mergeUploaded,
  } = useEventMedia(isSharedView ? undefined : id)

  const [event, setEvent] = useState<Event | null>(null)
  const shownEvents = useMemo(() => (event ? [event] : []), [event])
  const officialSiteUrl = useEventSites(shownEvents, races, { readRaces: !isSharedView }).get(
    event?.id ?? '',
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [recovering, setRecovering] = useState(false)
  const [tryingAgain, setTryingAgain] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadErrors, setUploadErrors] = useState<
    Array<{ fileName: string; code: MediaValidationErrorCode }>
  >([])
  const [itemToDelete, setItemToDelete] = useState<EventMedia | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // A shared view reads through a callable, not Firestore, so subscribing there
  // would only produce permission errors.
  const { track, loading: trackLoading } = useEventTrack(isSharedView ? undefined : event?.id)

  // Built from events already in memory, so a repeated course costs no reads and
  // needs no activity file: the official time is what ranks the runnings.
  const courseComparison = useMemo(
    () => (event && !isSharedView ? buildCourseComparison(event, allEvents) : null),
    [event, isSharedView, allEvents],
  )

  /**
   * Only for an anchor still ahead: this is the race the build-ups were run for,
   * and a race already run has a result instead of an estimate.
   */
  const projection = useMemo(() => {
    if (!event || isSharedView || !isFutureDate(event.date)) return null
    // The projection is for an anchor, and being one is a fact about the season
    // this running falls in.
    const race = races.find((candidate) => candidate.id === event.raceId)
    if (!race || !isAnchorFor(race, event.date.getFullYear())) return null
    return projectRaceTime(
      { distanceKm: event.realDistance, date: event.date },
      allEvents,
      racesPreparing(event.raceId, bucketListItems),
    )
  }, [allEvents, bucketListItems, event, isSharedView, races])

  /**
   * What the season says about this race.
   *
   * On the race's own page because the rules are about the calendar: a build-up
   * that has been scheduled is exactly the one whose taper clash matters.
   */
  const season = useMemo(() => {
    if (!event?.raceId || isSharedView) return undefined
    return buildSeasonBoard({
      races,
      entries: raceEntries,
      events: allEvents,
      items: bucketListItems,
    }).byRaceId.get(event.raceId)
  }, [allEvents, bucketListItems, event, isSharedView, raceEntries, races])

  /**
   * What this race changed, read in the order things happened. The band below
   * the header keeps the durable half of it for good.
   */
  const milestones = useMemo(() => {
    if (!event || isSharedView) return []
    return computeRaceMilestones({ event, events: allEvents, goals, performanceGoals })
  }, [allEvents, event, goals, isSharedView, performanceGoals])

  const isRecord = milestones.some(
    (milestone) => milestone.kind === 'personal_record' && milestone.superseded === null,
  )
  const returnTo = getEventDetailReturnTo(location.state, searchParams)
  const detailLinkState = eventLinkState(returnTo).state

  useEffect(() => {
    if (!id) return

    let cancelled = false

    if (sharedOwnerId) {
      if (sharedEvents.loading) {
        setLoading(true)
        return
      }

      if (sharedEvents.error) {
        setError(sharedEvents.error)
        setEvent(null)
        setLoading(false)
        return
      }

      const found = sharedEvents.events.find((item) => item.id === id)
      if (!cancelled) {
        setEvent(found ?? null)
        setError(found ? null : t('eventDetail.notFound'))
        setLoading(false)
      }
      return () => {
        cancelled = true
      }
    }

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const loaded = await getEvent(id!)
        if (cancelled) return
        if (!loaded) {
          setError(t('eventDetail.notFound'))
          setEvent(null)
          return
        }
        setEvent(loaded)
      } catch {
        if (!cancelled) setError(t('eventDetail.loadError'))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [id, sharedOwnerId, sharedEvents.loading, sharedEvents.error, sharedEvents.events, t])

  useEffect(() => {
    if (isSharedView) return

    const state = location.state as EventDetailState | null
    if (!state?.uploadedMedia?.length) return

    mergeUploaded(state.uploadedMedia)
    const nextState = state.returnTo ? { returnTo: state.returnTo } : null
    navigate(location.pathname, { replace: true, state: nextState })
  }, [isSharedView, location.pathname, location.state, mergeUploaded, navigate])

  async function handleRecoverToBucketList() {
    if (!event) return

    setRecovering(true)
    try {
      await addItem(eventToBucketListItem(event))
      await removeEvent(event.id)
      navigate('/planeamento')
    } catch {
      setError(t('eventDetail.recoverError'))
    } finally {
      setRecovering(false)
    }
  }

  /**
   * Next season, from the race that failed.
   *
   * A failure degrades one race and not the season, and there is always the
   * option of trying again. The failed race stays: it happened, and deleting it
   * is what "recover to bucket list" is for.
   */
  async function handleTryAgainNextSeason() {
    if (!event?.raceId) return

    setTryingAgain(true)
    try {
      const existingItem = bucketListItems.find((item) => item.raceId === event.raceId)
      const itemId =
        existingItem?.id ??
        (await addItem({ ...eventToBucketListItem(event), raceId: event.raceId }))

      const attempts = raceEntries.filter((entry) => entry.bucketListItemId === itemId)
      // The season after the race that failed, never after the latest attempt:
      // a recurring item has already been rolled over by the time the runner
      // asks, and asking twice must not book two seasons.
      const year = nextAttemptYear(event.date.getFullYear())
      const previous =
        attempts.find((entry) => entry.year === event.date.getFullYear()) ??
        attempts.reduce<RaceEntry | null>(
          (best, entry) => (!best || entry.year > best.year ? entry : best),
          null,
        )

      const already = attempts.some((entry) => entry.year === year)
      if (!already) {
        await addEntry(
          nextSeasonAttempt(itemId, year, {
            id: previous?.id ?? '',
            raceId: event.raceId,
            discipline: previous?.discipline ?? event.eventType,
            entryMethod: previous?.entryMethod ?? 'unknown',
            registrationUrl: previous?.registrationUrl,
          }),
        )
      }

      toast.success(t(already ? 'outcome.tryAgainExists' : 'outcome.tryAgainDone', { year }))
      // Straight at the entry that was just written. The season has no
      // calendar yet, which is exactly what that page is for.
      navigate(`/planeamento/inscricao/${event.raceId}/${year}`)
    } catch {
      setError(t('outcome.tryAgainError'))
    } finally {
      setTryingAgain(false)
    }
  }

  async function handleUploadMedia() {
    if (!event || !user || selectedFiles.length === 0) return
    if (!navigator.onLine) {
      toast.error(t('eventMedia.offline'))
      return
    }

    setUploading(true)
    setUploadErrors([])
    try {
      const result = await uploadEventMediaFiles(event.id, user.uid, selectedFiles, mediaCount)
      setUploadErrors(result.failures)
      if (result.uploaded.length > 0) {
        mergeUploaded(result.uploaded)
        setSelectedFiles([])
        toast.success(t('eventMedia.uploaded'))
      } else if (result.failures.length > 0 && selectedFiles.length > 0) {
        toast.error(t('eventMedia.uploadFailed'))
      }
    } catch {
      toast.error(t('errors.unknown'))
    } finally {
      setUploading(false)
    }
  }

  async function handleConfirmDeleteMedia() {
    if (!event || !itemToDelete) return

    setDeletingId(itemToDelete.id)
    try {
      await deleteEventMedia(event.id, itemToDelete)
      setItemToDelete(null)
    } catch {
      toast.error(t('errors.unknown'))
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <PageShell title={t('eventDetail.title')}>
        {isSharedView ? (
          <SharedDataLoading section="events" ownerName={ownerLabel} variant="compact" />
        ) : (
          <p className="mt-6 text-muted">{t('common.loading')}</p>
        )}
      </PageShell>
    )
  }

  if (error || !event) {
    return (
      <PageShell title={t('eventDetail.title')}>
        <p className="mt-6 text-danger">{error ?? t('eventDetail.notFound')}</p>
        <Link to={returnTo} className="mt-4 inline-block text-sm font-semibold text-primary">
          {t('eventDetail.back')}
        </Link>
      </PageShell>
    )
  }

  // A race already run, still marked confirmed, has to offer the result too:
  // otherwise the only way in was the list, and the page reads as a dead end.
  const showResults =
    !hideResults &&
    (event.status === 'completed' ||
      Boolean(event.time) ||
      (event.status === 'confirmed' && !isFutureDate(event.date)))
  const canEditResult =
    !isSharedView && (event.status === 'confirmed' || event.status === 'completed')
  const canLookupAgain = !isSharedView && !hideResults

  function reloadEvent() {
    void getEvent(event!.id).then((loaded) => {
      if (loaded) setEvent(loaded)
    })
  }

  /**
   * A result lands, and the race gets to say what it changed.
   *
   * Read with the freshly saved race put back into the history: the list from
   * the hook has not caught up with the write yet, and the whole reading turns
   * on this race being in it. Marks already celebrated stay quiet, so correcting
   * a time does not throw the same confetti twice.
   */
  async function handleResultSaved() {
    setEditingResult(false)
    const saved = (await getEvent(event!.id)) ?? event!
    setEvent(saved)

    // Reading a history that has not arrived yet would call this race a first
    // and a record on the strength of knowing nothing else.
    if (!user || isSharedView || eventsLoading) {
      toast.success(t('resultsForm.saved'))
      return
    }

    const marks = computeRaceMilestones({
      event: saved,
      events: allEvents,
      goals,
      performanceGoals,
    })
    const unseen = unseenMilestones(user.uid, saved.id, marks)

    if (unseen.length === 0) {
      toast.success(t('resultsForm.saved'))
      return
    }

    markMilestonesSeen(user.uid, saved.id, unseen)
    setCelebration(unseen)
  }

  return (
    <PageShell greeting={t('eventDetail.title')} title={event.name}>
      <div className="mt-6 max-w-3xl">
        <Link to={returnTo} className="text-sm font-semibold text-primary hover:text-primary-hover">
          {t('eventDetail.back')}
        </Link>

        <header
          className={[
            'mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-surface p-5',
            personalRecordRowClass(isRecord),
            isRecord ? 'border-accent' : 'border-border',
          ].join(' ')}
        >
          <div className="flex items-center gap-3">
            {event.emoji ? (
              <span className="text-4xl leading-none" aria-hidden>
                {event.emoji}
              </span>
            ) : null}
            <div>
              <p className="font-display text-2xl leading-none tracking-wide text-foreground">
                {formatDatePt(event.date)}
              </p>
              <p className="mt-1 text-sm text-muted">
                {formatEventTypeLabel(event.eventType)} · {event.realDistance} Km ·{' '}
                {event.location || t('common.dash')}
                {officialSiteUrl ? (
                  <>
                    {' · '}
                    <a
                      href={officialSiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-primary hover:text-primary-hover"
                    >
                      {t('common.officialSite')}
                      <ExternalLinkIcon />
                    </a>
                  </>
                ) : null}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!isSharedView && user ? (
              <AnchorToggle
                event={event}
                races={races}
                userId={user.uid}
                onChanged={reloadEvent}
              />
            ) : null}
            {event.outcomeReason ? (
              <button
                type="button"
                disabled={isSharedView}
                onClick={() => setEditingOutcome(true)}
                className="rounded-full border border-border px-2 py-0.5 text-xs font-semibold text-muted enabled:hover:border-primary enabled:hover:text-primary"
                title={isSharedView ? undefined : t('outcome.editTitle')}
              >
                {t(`outcome.reasons.${event.outcomeReason}`)}
              </button>
            ) : null}
            <StatusBadge status={event.status} />
          </div>
        </header>

        {celebration ? (
          <RaceCelebration
            event={event}
            milestones={celebration}
            returnTo={returnTo}
            onDismiss={() => setCelebration(null)}
          />
        ) : (
          <MilestoneBand
            event={event}
            milestones={durableMilestones(milestones)}
            returnTo={returnTo}
          />
        )}

        {!isSharedView && (needsOutcomeReason(event) || editingOutcome) ? (
          <OutcomeReasonPrompt
            eventId={event.id}
            current={event.outcomeReason}
            onSaved={() => {
              setEditingOutcome(false)
              reloadEvent()
            }}
          />
        ) : null}

        {editingResult && canEditResult ? (
          <div className="mt-6">
            <EventResultEditor
              event={event}
              canLookup={canEditResult}
              onEventChanged={reloadEvent}
              onSaved={() => void handleResultSaved()}
              onCancel={() => setEditingResult(false)}
            />
          </div>
        ) : showResults && event.time ? (
          // O ícone de voltar a procurar vive sobre os números, e só aparece
          // ao passar o rato: já há resultado, é uma segunda tentativa.
          <div className="group relative mt-6">
            <StatStrip
              items={[
                {
                  icon: <StopwatchIcon />,
                  value: event.time ?? t('common.dash'),
                  label: t('common.time'),
                  note: event.resultsVerified ? <VerifiedResultIndicator /> : undefined,
                },
                {
                  icon: <RoadIcon />,
                  value: event.pace ?? t('common.dash'),
                  label: t('common.paceUnit'),
                },
                {
                  icon: <FinishFlagIcon />,
                  value: event.classification
                    ? formatClassificationDisplay(event.classification)
                    : t('common.dash'),
                  label: t('common.classification'),
                },
              ]}
            />
            <div className="absolute -end-3 -top-3 z-10 flex gap-1">
              {canEditResult ? (
                <button
                  type="button"
                  onClick={() => setEditingResult(true)}
                  aria-label={t('eventDetail.editResult')}
                  title={t('eventDetail.editResult')}
                  className="rounded-full border border-border bg-surface p-1.5 text-muted opacity-0 shadow-sm transition-opacity hover:text-primary focus-visible:opacity-100 group-hover:opacity-100 max-sm:opacity-100"
                >
                  <PencilIcon />
                </button>
              ) : null}
            </div>
            {canLookupAgain ? (
              <OfficialResultsLookup
                event={event}
                onApplied={() => void handleResultSaved()}
                layout="icon"
              />
            ) : null}
          </div>
        ) : showResults ? (
          <div className="mt-6 rounded-xl border border-border bg-surface p-5">
            <p className="font-semibold text-foreground">{t('eventDetail.noResultYet')}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setEditingResult(true)}
                className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                {t('events.registerResults')}
              </button>

            </div>
          </div>
        ) : null}

        {forecastAvailable(event) ? <WeatherForecast key={event.id} event={event} /> : null}
        {/* After the track has loaded: with one, the race's own hours are read. */}
        {!isSharedView && !trackLoading && raceWeatherQuery(event, track) ? (
          <RaceWeather key={event.id} event={event} track={track} />
        ) : null}

        {!isSharedView && event.notes ? (
          <dl className="mt-6 rounded-xl border border-border bg-surface px-5">
            <DetailRow label={t('common.notes')}>{event.notes}</DetailRow>
          </dl>
        ) : null}

        {eventHasCoordinates(event) ? (
          <section className="mt-6" aria-label={t('eventDetail.locationMap')}>
            <h2 className="mb-3 text-sm font-semibold text-muted">{t('eventDetail.locationMap')}</h2>
            <Suspense
              fallback={
                <p className="rounded-lg border border-border bg-surface p-6 text-sm text-muted">
                  {t('common.loading')}
                </p>
              }
            >
              <EventLocationMap event={event} route={track?.route} />
            </Suspense>
          </section>
        ) : null}

        {season ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <SeasonNotes season={season} />
          </div>
        ) : null}

        {/* The paperwork, for the races that have any. Most have none, so this
            is an offer rather than a step: a lottery, a window that opens at
            nine in the morning, a place that has to be paid for by a date.
            A parkrun has none of these. */}
        {!isSharedView &&
        event.raceId &&
        !isKnownParkrun(event) &&
        (event.status === 'planned' || event.status === 'confirmed') ? (
          <Link
            to={`/eventos/${event.id}/inscricao`}
            className="mt-4 block rounded-lg border border-dashed border-border px-4 py-3 text-xs text-muted hover:border-primary hover:text-primary"
          >
            {raceEntries.some(
              (entry) => entry.raceId === event.raceId && entry.year === event.date.getFullYear(),
            )
              ? t('entry.openDeadlines')
              : t('entry.addDeadlines')}
          </Link>
        ) : null}

        {/* Only on the runner's own event, and only where the chain is broken:
            without it the catalog cannot fill in next year and this event's
            verified result cannot correct the day for anybody. */}
        {!isSharedView && user ? (
          <IdentifyInCatalog
            event={event}
            userId={user.uid}
            linked={Boolean(
              races.find((candidate) => candidate.id === event.raceId)?.catalogRaceId,
            )}
            onLinked={reloadEvent}
          />
        ) : null}

        {projection ? <RaceProjection projection={projection} /> : null}

        {courseComparison ? <CourseHistory comparison={courseComparison} returnTo={returnTo} /> : null}

        {/* A race still ahead has no file to upload, and offering one invites a
            training run to be filed as the race itself. */}
        {canEditResult && user && !isFutureDate(event.date) ? (
          <EventTrackSection
            event={event}
            track={track}
            loading={trackLoading}
            userId={user.uid}
          />
        ) : null}

        {!isSharedView && event.status === 'completed' ? (
          <section className="mt-6 rounded-lg border border-border bg-surface p-5">
            <h2 className="text-lg font-semibold text-foreground">{t('eventMedia.title')}</h2>
            {mediaError && mediaItems.length === 0 ? (
              <p className="mt-2 text-sm text-danger" role="alert">
                {t('eventMedia.loadError')}
              </p>
            ) : null}
            <div className="mt-4">
              <EventMediaGallery
                items={mediaItems}
                eventName={event.name}
                loading={mediaLoading}
                deletingId={deletingId}
                itemToDelete={itemToDelete}
                onRequestDelete={setItemToDelete}
                onConfirmDelete={() => void handleConfirmDeleteMedia()}
                onCancelDelete={() => setItemToDelete(null)}
              />
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <EventMediaUpload
                currentCount={mediaCount}
                selectedFiles={selectedFiles}
                onSelectedFilesChange={setSelectedFiles}
                uploading={uploading}
                uploadErrors={uploadErrors}
                onUpload={() => void handleUploadMedia()}
              />
            </div>
          </section>
        ) : null}

        {!isSharedView ? (
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/eventos/${event.id}/editar`}
            state={detailLinkState}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            {t('common.edit')}
          </Link>

          {offersNextEdition(event.outcomeReason) && event.raceId ? (
            <button
              type="button"
              onClick={() => void handleTryAgainNextSeason()}
              disabled={tryingAgain}
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-background disabled:opacity-60"
            >
              {t('outcome.tryAgain')}
            </button>
          ) : null}

          {canRecoverEventToBucketList(event.status) ? (
            <button
              type="button"
              onClick={() => void handleRecoverToBucketList()}
              disabled={recovering}
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-background disabled:opacity-60"
            >
              {recovering ? t('eventDetail.recovering') : t('eventDetail.recoverBucket')}
            </button>
          ) : null}
        </div>
        ) : null}
      </div>
    </PageShell>
  )
}

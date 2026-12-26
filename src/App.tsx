import {
  lazy,
  startTransition,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { Profile } from '@/components/Profile/Profile'
import { HomeGradient } from '@/components/HomeGradient/HomeGradient'
import { UsageHeatmap } from '@/components/UsageHeatmap/UsageHeatmap'
import { Experience } from '@/components/Experience/Experience'
import { WorkTools } from '@/components/WorkTools/WorkTools'
import { GlassProvider } from '@/components/PortfolioHeader/GlassProvider'
import { PortfolioHeader } from '@/components/PortfolioHeader/PortfolioHeader'
import { HomeCases } from '@/components/PortfolioTabs/HomeCases'
import type { PortfolioTab } from '@/components/PortfolioTabs/PortfolioTabs'
import { DockBar } from '@/components/DockBar/DockBar'
import { Footer } from '@/components/Footer/Footer'
import { ScrollBar } from '@/components/ScrollBar/ScrollBar'
import { caseIdFromHash, caseViews, hasCaseView } from '@/components/cases/caseRoutes'
import { AnalyticsConsent } from '@/components/AnalyticsConsent/AnalyticsConsent'
import { cases } from '@/data/cases'
import { initSfx, tabTick } from '@/lib/sound'
import { initAnalytics, trackEvent } from '@/lib/analytics'
import { useGlassSettings } from '@/lib/glass/useGlassSettings'
import { useMobileLayout } from '@/lib/useMobileLayout'
import {
  adjacentSection,
  navigationArrival,
  sectionEdgeDirection,
  sectionScrollPosition,
  type ScrollNavigation,
  type SectionScrollDirection,
} from '@/lib/sectionScroll'
import styles from './App.module.css'

const PortfolioTabs = lazy(() => import('@/components/PortfolioTabs/PortfolioTabs')
  .then(({ PortfolioTabs }) => ({ default: PortfolioTabs })))
const Cv = lazy(() => import('@/components/Cv/Cv').then(({ Cv }) => ({ default: Cv })))

const SECTION_ORDER: PortfolioTab[] = ['home', 'explorations', 'about']
const WHEEL_SECTION_DISTANCE = 480
const WHEEL_SECTION_DURATION_MS = 800
const WHEEL_IDLE_MS = 650
const TOUCH_SECTION_DISTANCE = 400

const SCROLL_STORAGE_PREFIX = 'darling-live:scroll:'

function useHash() {
  const [hash, setHash] = useState(() =>
    typeof window === 'undefined' ? '' : window.location.hash,
  )
  useEffect(() => {
    const on = () => {
      const nextHash = window.location.hash
      // Keep the current panel mounted until the destination's chunk is ready.
      startTransition(() => setHash(nextHash))
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

function tabFromHash(hash: string): PortfolioTab {
  if (hash === '#work' || hash === '#works') return 'work'
  if (hash === '#explorations') return 'explorations'
  if (hash === '#about' || hash === '#contact') return 'about'
  return 'home'
}

function scrollStorageKey(hash: string) {
  const route =
    hash === '#cv' || hash.startsWith('#case/') ? hash : `#${tabFromHash(hash)}`
  return `${SCROLL_STORAGE_PREFIX}${route}`
}

function saveScrollPosition(hash: string, position = window.scrollY) {
  if (hash.startsWith('#case/')) return
  try {
    window.localStorage.setItem(scrollStorageKey(hash), String(Math.max(0, position)))
  } catch {
    // Browsers may disable localStorage; navigation still works without memory.
  }
}

function savedScrollPosition(hash: string) {
  try {
    const stored = Number(window.localStorage.getItem(scrollStorageKey(hash)))
    return Number.isFinite(stored) ? Math.max(0, stored) : 0
  } catch {
    return 0
  }
}

function scrollImmediatelyTo(hash: string, navigation: ScrollNavigation = 'restore') {
  const root = document.documentElement
  const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight)
  const arrival = navigationArrival(hash, navigation)
  const target = sectionScrollPosition(arrival, maxScroll, arrival === 'saved' ? savedScrollPosition(hash) : 0)
  window.scrollTo({ top: target, behavior: 'instant' })
}

function App() {
  const glassSourceRef = useRef<HTMLDivElement>(null)
  const glassController = useGlassSettings()
  const mobileControls = useMobileLayout()
  const hash = useHash()
  const caseId = caseIdFromHash(hash)
  const caseStudy = cases.find((study) => study.id === caseId)
  const CaseView = caseStudy && !caseStudy.disabled && hasCaseView(caseId) ? caseViews[caseId] : undefined
  const onCase = !!CaseView
  const casePalette = onCase ? caseStudy?.skyPalette : undefined
  const onCv = hash === '#cv'
  const activeTab = tabFromHash(hash)
  const onHome = !onCase && !onCv && activeTab === 'home'
  const hasSky = !onCase && activeTab !== 'work'
  const [visitedHome, setVisitedHome] = useState(onHome)
  if (onHome && !visitedHome) setVisitedHome(true)
  const nextTab = adjacentSection(SECTION_ORDER, activeTab, 'forward')
  const previousTab = adjacentSection(SECTION_ORDER, activeTab, 'backward')
  const scrollNavigationRef = useRef<ScrollNavigation>('restore')
  const committedHashRef = useRef(hash)
  const caseReturnTabRef = useRef<'home' | 'work'>('work')
  const resetSectionTransitionRef = useRef<() => void>(() => {})

  const showTab = useCallback((tab: PortfolioTab, navigation: ScrollNavigation = 'restore') => {
    const nextHash = `#${tab}`
    const isScrollTransition = navigation === 'forward' || navigation === 'backward'
    if (!isScrollTransition) resetSectionTransitionRef.current()
    saveScrollPosition(committedHashRef.current)
    scrollNavigationRef.current = navigation
    if (window.location.hash === nextHash) {
      if (committedHashRef.current === nextHash) {
        scrollImmediatelyTo(nextHash, navigation)
        scrollNavigationRef.current = 'restore'
      }
      return
    }
    if (!isScrollTransition) tabTick()
    window.location.hash = nextHash
  }, [])

  const selectTab = useCallback((tab: PortfolioTab) => showTab(tab, 'menu'), [showTab])
  const showContact = useCallback(() => showTab('about'), [showTab])
  const closeCase = () => showTab(caseReturnTabRef.current)

  const navigateSection = useCallback(
    (direction: SectionScrollDirection) => {
      if (direction === 'forward' && nextTab) showTab(nextTab, 'forward')
      else if (direction === 'backward' && previousTab) showTab(previousTab, 'backward')
    },
    [nextTab, previousTab, showTab],
  )

  const sectionTransition = useSectionScroll({
    activeTab,
    disabled: onCase,
    onNavigate: navigateSection,
  })
  useEffect(() => {
    resetSectionTransitionRef.current = sectionTransition.reset
  }, [sectionTransition.reset])
  const pendingTab =
    sectionTransition.direction === 'backward' ? previousTab : nextTab

  useEffect(() => {
    initSfx()
    initAnalytics()
  }, [])

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  // Cases and menu selections start at the top. Section gestures enter through
  // the matching edge; other section returns can restore their saved position.
  useLayoutEffect(() => {
    committedHashRef.current = hash
    if (!onCase && !onCv) caseReturnTabRef.current = onHome ? 'home' : 'work'
    scrollImmediatelyTo(hash, scrollNavigationRef.current)
    scrollNavigationRef.current = 'restore'
  }, [hash, onCase, onCv, onHome])

  useLayoutEffect(() => {
    if (onCase) return

    let latestPosition = window.scrollY
    let saveTimer: number | undefined

    const persist = () => {
      window.clearTimeout(saveTimer)
      saveTimer = undefined
      saveScrollPosition(hash, latestPosition)
    }
    const onScroll = () => {
      latestPosition = window.scrollY
      saveTimer ??= window.setTimeout(persist, 200)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', persist)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', persist)
      persist()
    }
  }, [hash, onCase])

  useEffect(() => {
    trackEvent('route_view', {
      case_id: hash.startsWith('#case/') ? hash.slice('#case/'.length) : undefined,
    })
  }, [hash])

  return (
    <>
      {onCv ? (
        <Cv />
      ) : (
        <GlassProvider>
          <PortfolioHeader
            backdropRef={glassSourceRef}
            glassController={glassController}
            showSideControls={!mobileControls}
            caseName={onCase && !mobileControls ? caseStudy?.name : undefined}
            showBack={onCase}
            onBack={onCase ? closeCase : undefined}
            activeTab={onCase || activeTab === 'work' ? null : activeTab}
            pendingTab={onCase ? undefined : pendingTab}
            transitionProgress={onCase ? 0 : sectionTransition.progress}
            transitionDirection={onCase ? undefined : sectionTransition.direction}
            onTabChange={selectTab}
          />
          <div ref={glassSourceRef} className={casePalette ? styles.caseScene : undefined}>
            {(hasSky || casePalette) && <HomeGradient showColor={Boolean(casePalette)} palette={casePalette} />}
            {onCase ? (
              <CaseView />
            ) : (
              <div id="top" className={styles.page} data-sky={hasSky ? (onHome ? 'home' : 'section') : undefined}>
                {visitedHome && (
                  <main
                    id="panel-home"
                    className={styles.homeScreen}
                    role="tabpanel"
                    aria-labelledby="tab-home"
                    hidden={!onHome}
                  >
                    <Profile />
                    {onHome && (
                      <>
                        <div className={styles.activity}>
                          <UsageHeatmap />
                        </div>
                        <Experience />
                        <HomeCases />
                        <WorkTools />
                      </>
                    )}
                  </main>
                )}
                {activeTab !== 'home' && (
                  <PortfolioTabs key={activeTab} activeTab={activeTab} />
                )}
              </div>
            )}
          </div>
          <Footer palette={casePalette} />
          <DockBar
            backdropRef={glassSourceRef}
            glass={glassController.settings}
            showControls={mobileControls}
            showBack={onCase}
            onBack={onCase ? closeCase : undefined}
            onContact={showContact}
          />
          {!onCase && <ScrollBar />}
        </GlassProvider>
      )}
      <AnalyticsConsent />
    </>
  )
}

function useSectionScroll({
  activeTab,
  disabled,
  onNavigate,
}: {
  activeTab: PortfolioTab
  disabled: boolean
  onNavigate: (direction: SectionScrollDirection) => void
}) {
  const [progress, setProgress] = useState(0)
  const [direction, setDirection] = useState<SectionScrollDirection>()
  const reset = useCallback(() => {
    setProgress(0)
    setDirection(undefined)
  }, [])

  useEffect(() => {
    if (disabled) return

    let wheelTravel = 0
    let lastWheelAt = 0
    let gestureStartedAt = 0
    let idleTimer: number | null = null
    let touchStartY: number | null = null
    let touchStartEdge: 'top' | 'bottom' | 'both' | null = null
    let gestureDirection: SectionScrollDirection | null = null

    const atBottom = () =>
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2
    const atTop = () => window.scrollY <= 2
    const hasNeighbor = (nextDirection: SectionScrollDirection) =>
      adjacentSection(SECTION_ORDER, activeTab, nextDirection) !== undefined

    const clearIdleTimer = () => {
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer)
        idleTimer = null
      }
    }

    const resetGesture = () => {
      clearIdleTimer()
      wheelTravel = 0
      lastWheelAt = 0
      gestureStartedAt = 0
      touchStartY = null
      touchStartEdge = null
      gestureDirection = null
      setProgress(0)
      setDirection(undefined)
    }

    const navigate = (nextDirection: SectionScrollDirection) => {
      resetGesture()
      setDirection(nextDirection)
      onNavigate(nextDirection)
    }

    const updateWheelProgress = (delta: number, nextDirection: SectionScrollDirection) => {
      const now = performance.now()
      if (gestureDirection !== nextDirection || now - lastWheelAt > WHEEL_IDLE_MS) {
        resetGesture()
        gestureDirection = nextDirection
        gestureStartedAt = now
        setDirection(nextDirection)
      }
      lastWheelAt = now
      wheelTravel += Math.min(Math.abs(delta), 44)

      const elapsed = now - gestureStartedAt
      if (wheelTravel >= WHEEL_SECTION_DISTANCE && elapsed >= WHEEL_SECTION_DURATION_MS) {
        navigate(nextDirection)
        return
      }

      const distanceProgress = wheelTravel / WHEEL_SECTION_DISTANCE
      const timeProgress = (elapsed + 80) / (WHEEL_SECTION_DURATION_MS + 80)
      setProgress(Math.min(distanceProgress, timeProgress, 1))
      clearIdleTimer()
      idleTimer = window.setTimeout(resetGesture, WHEEL_IDLE_MS)
    }

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY === 0 || event.ctrlKey) return

      const nextDirection = sectionEdgeDirection(
        event.deltaY,
        window.scrollY,
        Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
      )
      if (!nextDirection || !hasNeighbor(nextDirection)) {
        resetGesture()
        return
      }

      // The extra gesture belongs to section navigation, not to either
      // section's native scroll position.
      event.preventDefault()

      updateWheelProgress(event.deltaY, nextDirection)
    }

    const onTouchStart = (event: TouchEvent) => {
      resetGesture()
      const startsAtTop = atTop()
      const startsAtBottom = atBottom()
      if (!startsAtBottom && !startsAtTop) return
      touchStartY = event.touches[0]?.clientY ?? null
      touchStartEdge =
        startsAtTop && startsAtBottom
          ? 'both'
          : startsAtTop
            ? 'top'
            : 'bottom'
    }

    const onTouchMove = (event: TouchEvent) => {
      if (touchStartY === null) return
      const currentY = event.touches[0]?.clientY
      if (currentY === undefined) return

      const distance = touchStartY - currentY
      if (Math.abs(distance) < 8) return

      // A native page scroll and an inter-page swipe must never share the same
      // touch. Only arm navigation when the gesture started on the matching
      // edge and its first meaningful movement points out of that edge.
      const startedForForward =
        touchStartEdge === 'bottom' || touchStartEdge === 'both'
      const startedForBackward =
        touchStartEdge === 'top' || touchStartEdge === 'both'
      const nextDirection =
        distance > 0 && startedForForward && atBottom()
          ? 'forward'
          : distance < 0 && startedForBackward && atTop()
            ? 'backward'
            : null
      if (!nextDirection || !hasNeighbor(nextDirection)) {
        resetGesture()
        return
      }
      event.preventDefault()

      if (gestureDirection !== nextDirection) {
        gestureDirection = nextDirection
        setDirection(nextDirection)
      }
      const threshold = Math.min(TOUCH_SECTION_DISTANCE, window.innerHeight * 0.72)
      const distanceProgress = Math.min(Math.abs(distance) / threshold, 1)
      setProgress(distanceProgress)
      if (distanceProgress >= 1) navigate(nextDirection)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const nextDirection =
        ['ArrowDown', 'PageDown'].includes(event.key) ||
        (event.key === ' ' && !event.shiftKey)
          ? 'forward'
          : ['ArrowUp', 'PageUp'].includes(event.key) ||
              (event.key === ' ' && event.shiftKey)
            ? 'backward'
            : null
      if (!nextDirection) return
      const atEdge = nextDirection === 'forward' ? atBottom() : atTop()
      if (!atEdge || !hasNeighbor(nextDirection)) {
        return
      }

      event.preventDefault()

      updateWheelProgress(52, nextDirection)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', resetGesture, { passive: true })
    window.addEventListener('touchcancel', resetGesture, { passive: true })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      clearIdleTimer()
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', resetGesture)
      window.removeEventListener('touchcancel', resetGesture)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeTab, disabled, onNavigate])

  return { progress, direction, reset }
}

export default App

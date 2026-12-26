import { useEffect, useState } from 'react'
import { GLASS_DEFAULTS, normalizeGlassSettings, type GlassSettings } from './glassSettings'

const storageKey = 'portfolio:glass:v1'

function loadSettings(tuning: boolean): GlassSettings {
  if (tuning) {
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) return normalizeGlassSettings(JSON.parse(stored))
    } catch { /* A blocked store should not prevent the portfolio from loading. */ }
  }
  return normalizeGlassSettings(GLASS_DEFAULTS)
}

export function useGlassSettings() {
  const tuning = import.meta.env.DEV && new URLSearchParams(window.location.search).has('glass')
  const [preview, setPreview] = useState(() => loadSettings(tuning))
  // Experimental panel values belong to the tuning view; the normal portfolio
  // always shows the maintained defaults, including after a hot update.
  const settings = tuning ? preview : GLASS_DEFAULTS

  useEffect(() => {
    if (!tuning) return
    const update = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setPreview(loadSettings(tuning))
    }
    window.addEventListener('storage', update)
    return () => window.removeEventListener('storage', update)
  }, [tuning])

  const updateSettings = (next: GlassSettings) => {
    const normalized = normalizeGlassSettings(next)
    setPreview(normalized)
    if (tuning) {
      try { localStorage.setItem(storageKey, JSON.stringify(normalized)) } catch { /* Use in memory. */ }
    }
  }

  return { settings, updateSettings, tuning }
}

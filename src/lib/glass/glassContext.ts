import { createContext } from 'react'
import type { GlassScene } from '../../../vendor/moerat/scene/scene'

// undefined during startup, null for the original SVG backend.
export const GlassContext = createContext<GlassScene | undefined | null>(undefined)

import { lazy } from 'react'

const caseLoaders = {
  zinda: () => import('./CaseZinda').then(({ CaseZinda }) => ({ default: CaseZinda })),
  uxart: () => import('./CaseUxart').then(({ CaseUxart }) => ({ default: CaseUxart })),
}

type CaseId = keyof typeof caseLoaders
const caseModules = new Map<CaseId, ReturnType<(typeof caseLoaders)[CaseId]>>()

function loadCase(id: CaseId) {
  const started = caseModules.get(id)
  if (started) return started
  const module = caseLoaders[id]().catch((error: unknown) => {
    caseModules.delete(id)
    throw error
  })
  caseModules.set(id, module)
  return module
}

export const caseViews = {
  zinda: lazy(() => loadCase('zinda')),
  uxart: lazy(() => loadCase('uxart')),
}

export function caseIdFromHash(hash: string) {
  if (!hash.startsWith('#case/')) return ''
  const id = hash.slice('#case/'.length)
  return id === 'zinda-system' || id === 'zinda-mobile' ? 'zinda' : id
}

export function hasCaseView(id: string): id is CaseId {
  return Object.hasOwn(caseLoaders, id)
}

export function preloadCaseRoute(hash: string) {
  const id = caseIdFromHash(hash)
  if (hasCaseView(id)) return loadCase(id)
}

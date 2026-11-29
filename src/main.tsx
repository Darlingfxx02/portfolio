import { createElement, lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { getInitialLanguage, LanguageProvider } from '@/lib/i18n'
import { ThemeProvider } from '@/lib/theme'
import { preloadCaseRoute } from '@/components/cases/caseRoutes'
import './index.css'
import './tailwind.css'

const mockupEditorModule = lazy(() => import('./tools/mockup/MockupEditor.tsx'))
const zindaPrototypeModule = lazy(() => import('./tools/zinda/ZindaPrototype.tsx'))
const portfolioModule = lazy(async () => {
  // A direct case link can fetch its route while the portfolio shell loads.
  void preloadCaseRoute(window.location.hash)?.catch(() => {})
  const [{ default: App }, { PersonalizationProvider }, { SiteBoot }] =
    await Promise.all([
      import('./App.tsx'),
      import('@/lib/personalization'),
      import('@/components/LoadingScreen/SiteBoot'),
    ])

  return {
    default: () => (
      <LanguageProvider>
        <ThemeProvider>
          <PersonalizationProvider>
            <SiteBoot>
              <App />
            </SiteBoot>
          </PersonalizationProvider>
        </ThemeProvider>
      </LanguageProvider>
    ),
  }
})

// Apply the saved language before React paints to avoid a language flash while
// keeping startup compatible with the site's strict CSP.
document.documentElement.lang = getInitialLanguage()

const toolPath = window.location.pathname.replace(/\/$/, '')
const page = toolPath === '/tools/zinda'
  ? zindaPrototypeModule
  : toolPath === '/tools/mockup' ? mockupEditorModule : portfolioModule

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>
      {createElement(page)}
    </Suspense>
  </StrictMode>,
)

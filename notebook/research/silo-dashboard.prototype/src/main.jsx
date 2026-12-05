/*
 * Design Notebook bootstrap for the Silo Dashboard prototype.
 *
 * Follows the authoring format of design-notebook examples
 * (examples/notebook/statefully and examples/notebook/lowland):
 * PrototypeProvider from @dfosco/statefully 0.2.1 with route-based flow
 * selection, plus the notebook runtime route binding. The original app
 * component tree lives in ./index.jsx and imports its host API from ./host.js.
 */
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { PrototypeProvider, useTheme } from '@dfosco/statefully/react'
import { prototypeRouteBasePath } from 'design-notebook/runtime/route'
import { usePrototypeRoute } from 'design-notebook/runtime/react'
import SiloDashboard from './index.jsx'
import 'virtual:statefully-data-index'

const prototypeId = 'silo-dashboard'
const routeBasePath = import.meta.env.PROD
  ? prototypeRouteBasePath(prototypeId, {
      mode: 'static',
      base: import.meta.env.BASE_URL,
      baseIsPrototypePrefix: true,
    })
  : prototypeRouteBasePath(prototypeId, { mode: 'local' })

/*
 * The ported silo-dashboard.css switches light/dark through data-sb-theme /
 * data-sb-prototype-theme on the document element (the Hypercanvas host
 * convention). Statefully owns the theme store in the notebook runtime, so
 * mirror its current theme onto the attributes the stylesheet expects.
 */
function ThemeBridge() {
  const [theme] = useTheme()
  useEffect(() => {
    const value = theme ?? 'system'
    document.documentElement.setAttribute('data-sb-prototype-theme', value)
    document.documentElement.setAttribute('data-sb-theme', value)
  }, [theme])
  return null
}

function PrototypeApp() {
  const route = usePrototypeRoute({ basePath: routeBasePath })
  const viewSegment = route.pathname.split('/').filter(Boolean).at(-1)
  const initialView = viewSegment === 'projects' ? 'projects' : 'utilization'
  return (
    <PrototypeProvider
      prototype={prototypeId}
      flow="default"
      flowSelection="route"
      route={route}
    >
      <ThemeBridge />
      <SiloDashboard initialView={initialView} />
    </PrototypeProvider>
  )
}

const root = globalThis.__prototypeRoot ??= createRoot(document.getElementById('root'))
root.render(
  <StrictMode>
    <PrototypeApp />
  </StrictMode>,
)

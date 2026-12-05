import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrototypeProvider } from '@dfosco/statefully/react'
import { prototypeRouteBasePath } from 'design-notebook/runtime/route'
import { usePrototypeRoute } from 'design-notebook/runtime/react'
import StartupSignup from './index.jsx'
import 'virtual:statefully-data-index'

const prototypeId = 'loopline-signup'
const routeBasePath = import.meta.env.PROD
  ? prototypeRouteBasePath(prototypeId, {
      mode: 'static',
      base: import.meta.env.BASE_URL,
      baseIsPrototypePrefix: true,
    })
  : prototypeRouteBasePath(prototypeId, { mode: 'local' })

function PrototypeApp() {
  const route = usePrototypeRoute({ basePath: routeBasePath })
  return (
    <PrototypeProvider
      prototype={prototypeId}
      flow="default"
      flowSelection="route"
      route={route}
    >
      <StartupSignup key={route.pathname + route.search} />
    </PrototypeProvider>
  )
}

const root = globalThis.__prototypeRoot ??= createRoot(document.getElementById('root'))
root.render(
  <StrictMode>
    <PrototypeApp />
  </StrictMode>,
)

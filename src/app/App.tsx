import { AppProviders } from '@/providers'
import { AppRouter } from '@/app/router'

export function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { RouteVisualization } from '../components/routes/RouteVisualization'

export const Route = createFileRoute('/routes')({
  component: RoutesPage,
})

function RoutesPage() {
  return <RouteVisualization />
}

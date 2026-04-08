import { createFileRoute } from '@tanstack/react-router'
import { ExecutionLog } from '../components/execution/ExecutionLog'

export const Route = createFileRoute('/execution')({
  component: ExecutionPage,
})

function ExecutionPage() {
  return <ExecutionLog />
}

import { createFileRoute } from '@tanstack/react-router'
import { SignalsTable } from '../components/signals/SignalsTable'

export const Route = createFileRoute('/signals')({
  component: SignalsPage,
})

function SignalsPage() {
  return <SignalsTable />
}

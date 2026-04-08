import { createFileRoute } from '@tanstack/react-router'
import { SettingsForm } from '../components/settings/SettingsForm'

export const Route = createFileRoute('/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  return <SettingsForm />
}

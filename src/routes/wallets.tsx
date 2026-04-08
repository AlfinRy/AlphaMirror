import { createFileRoute } from '@tanstack/react-router'
import { WalletList } from '../components/wallets/WalletList'

export const Route = createFileRoute('/wallets')({
  component: WalletsPage,
})

function WalletsPage() {
  return <WalletList />
}

// TanStack Query Hooks for Dashboard Data
// This will integrate with OnchainOS skills in production

import { useQuery, useMutation, useQueryClient, type UseQueryResult } from '@tanstack/react-query'
import type {
  Metric,
  Signal,
  Wallet,
  LogEntry,
  Route,
  RiskItem,
  ExecutionFlowStep,
  TickerItem,
  Settings,
} from './types'
import {
  fetchMetrics,
  fetchSignals,
  fetchWallets,
  fetchLogs,
  fetchRoutes,
  fetchRiskProfile,
  fetchExecutionFlow,
  fetchTickerItems,
  mockDefaultSettings,
} from './mockData'

// Query Keys
export const queryKeys = {
  metrics: ['metrics'] as const,
  signals: ['signals'] as const,
  wallets: ['wallets'] as const,
  logs: ['logs'] as const,
  routes: ['routes'] as const,
  riskProfile: ['riskProfile'] as const,
  executionFlow: ['executionFlow'] as const,
  tickerItems: ['tickerItems'] as const,
  settings: ['settings'] as const,
}

// Hooks
export const useMetrics = (): UseQueryResult<Metric[]> => {
  return useQuery({
    queryKey: queryKeys.metrics,
    queryFn: fetchMetrics,
    refetchInterval: 30000,
  })
}

export const useSignals = (): UseQueryResult<Signal[]> => {
  return useQuery({
    queryKey: queryKeys.signals,
    queryFn: fetchSignals,
    refetchInterval: 30000,
  })
}

export const useWallets = (): UseQueryResult<Wallet[]> => {
  return useQuery({
    queryKey: queryKeys.wallets,
    queryFn: fetchWallets,
    refetchInterval: 60000,
  })
}

export const useLogs = (): UseQueryResult<LogEntry[]> => {
  return useQuery({
    queryKey: queryKeys.logs,
    queryFn: fetchLogs,
    refetchInterval: 5000,
  })
}

export const useRoutes = (): UseQueryResult<Route[]> => {
  return useQuery({
    queryKey: queryKeys.routes,
    queryFn: fetchRoutes,
    refetchInterval: 30000,
  })
}

export const useRiskProfile = (): UseQueryResult<RiskItem[]> => {
  return useQuery({
    queryKey: queryKeys.riskProfile,
    queryFn: fetchRiskProfile,
    refetchInterval: 30000,
  })
}

export const useExecutionFlow = (): UseQueryResult<ExecutionFlowStep[]> => {
  return useQuery({
    queryKey: queryKeys.executionFlow,
    queryFn: fetchExecutionFlow,
    refetchInterval: 30000,
  })
}

export const useTickerItems = (): UseQueryResult<TickerItem[]> => {
  return useQuery({
    queryKey: queryKeys.tickerItems,
    queryFn: fetchTickerItems,
    refetchInterval: 30000,
  })
}

// Settings hook with localStorage persistence
export const useSettings = () => {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: queryKeys.settings,
    queryFn: async (): Promise<Settings> => {
      const stored = localStorage.getItem('alpha-mirror-settings')
      if (stored) {
        return JSON.parse(stored) as Settings
      }
      return mockDefaultSettings
    },
    staleTime: Infinity,
  })

  const updateSettings = useMutation({
    mutationFn: async (newSettings: Partial<Settings>) => {
      const current = query.data || mockDefaultSettings
      const updated = { ...current, ...newSettings }
      localStorage.setItem('alpha-mirror-settings', JSON.stringify(updated))
      return updated
    },
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.settings, data)
    },
  })

  return {
    settings: query.data || mockDefaultSettings,
    updateSettings: updateSettings.mutate,
    isPending: query.isPending,
  }
}

// Mutation for toggling wallet follow status
export const useToggleFollow = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ address, following }: { address: string; following: boolean }) => {
      // In production, this would call an API/OnchainOS skill
      return { address, following }
    },
    onMutate: async ({ address }) => {
      // Cancel ongoing queries
      await queryClient.cancelQueries({ queryKey: queryKeys.wallets })

      // Snapshot previous value
      const previousWallets = queryClient.getQueryData(queryKeys.wallets)

      // Optimistically update
      queryClient.setQueryData<Wallet[]>(queryKeys.wallets, (old) => {
        return old?.map((w) =>
          w.address === address ? { ...w, following: !w.following } : w
        )
      })

      // Return context with previous value
      return { previousWallets }
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousWallets) {
        queryClient.setQueryData(queryKeys.wallets, context.previousWallets)
      }
    },
    onSettled: () => {
      // Refetch to ensure consistency
      queryClient.invalidateQueries({ queryKey: queryKeys.wallets })
    },
  })
}

// OnchainOS Skill Wrappers (to be implemented with actual MCP skills)
export const onchainos = {
  // okx-dex-signal: Fetch top trader wallets
  async fetchTopWallets(chain: string = 'xlayer', limit: number = 20) {
    // TODO: Integrate with okx-dex-signal skill
    return fetchWallets()
  },

  // okx-dex-token: Token analytics
  async fetchTokenAnalytics(contractAddress: string) {
    // TODO: Integrate with okx-dex-token skill
    return null
  },

  // okx-security: Token risk check
  async checkTokenRisk(contractAddress: string) {
    // TODO: Integrate with okx-security skill
    return { riskScore: 0, flags: [] }
  },

  // okx-onchain-gateway: Execute transaction
  async executeSwap(params: { tokenIn: string; tokenOut: string; amount: string }) {
    // TODO: Integrate with okx-onchain-gateway skill
    return { txHash: '0x0000...0000' }
  },
}

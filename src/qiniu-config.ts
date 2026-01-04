import { FetchFunction } from '@ai-sdk/provider-utils'

export interface QiniuConfig {
  provider: string
  headers: () => Record<string, string | undefined>
  url: (options: { modelId: string; path: string }) => string
  fetch?: FetchFunction
}

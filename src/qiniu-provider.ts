import { EmbeddingModelV3, ImageModelV3, LanguageModelV3, NoSuchModelError, ProviderV3 } from '@ai-sdk/provider'
import { FetchFunction, loadApiKey, VERSION, withoutTrailingSlash, withUserAgentSuffix } from '@ai-sdk/provider-utils'
import { QiniuChatLanguageModel } from './chat/qiniu-chat-language-model'
import { QiniuChatModeId } from './chat/qiniu-chat-options'

export interface QiniuProvider extends ProviderV3 {
  (modelId: QiniuChatModeId): LanguageModelV3

  /**
   * 创建文本生成模型。
   * @param modelId 用于文本生成的模型 ID。
   */
  languageModel(modelId: QiniuChatModeId): LanguageModelV3

  /**
   * 创建文本生成模型。
   * @param modelId 用于文本生成的模型 ID。
   */
  chat(modelId: QiniuChatModeId): LanguageModelV3

  embeddingModel: (modelId: string) => EmbeddingModelV3

  imageModel(modelId: string): ImageModelV3
}

export interface QiniuProviderSettings {
  /**
   * 对 API 调用使用不同的 URL 前缀，例如使用代理服务器。
   * 默认前缀是"https://api.qnaigc.com/v1"。
   */
  baseURL?: string

  /**
   * 使用“Authorization”标头发送的 API 密钥。
   * 它默认为“QINIU_API_KEY”环境变量。
   */
  apiKey?: string

  /**
   * 要包含在请求中的自定义标头。
   */
  headers?: Record<string, string>

  /**
   * 自定义获取实现。您可以将其用作拦截请求的中间件，或者提供自定义的获取实现，例如测试。
   */
  fetch?: FetchFunction
}

/** 创建 Qiniu AI 提供程序实例。 */
export function createQiniu(options?: QiniuProviderSettings): QiniuProvider {
  const baseURL = withoutTrailingSlash(options?.baseURL) ?? 'https://api.qnaigc.com/v1'

  const getHeaders = () => {
    const apiKey = loadApiKey({
      apiKey: options?.apiKey,
      environmentVariableName: 'QINIU_API_KEY',
      description: 'Qiniu API key',
    })
    return withUserAgentSuffix(
      {
        Authorization: `Bearer ${apiKey}`,
        ...options?.headers,
      },
      `ai-sdk/qiniu/${VERSION}`,
    )
  }

  const createChatModel = (modelId: QiniuChatModeId) => {
    return new QiniuChatLanguageModel(modelId, {
      provider: 'qiniu.chat',
      url: ({ path }) => `${baseURL}${path}`,
      headers: getHeaders,
      fetch: options?.fetch,
    })
  }

  const createEmbeddingModel = (modelId: string) => {
    throw new NoSuchModelError({ modelId, modelType: 'embeddingModel' })
  }

  const createImageModel = (modelId: string) => {
    throw new NoSuchModelError({ modelId, modelType: 'imageModel' })
  }

  const provider = (modelId: QiniuChatModeId) => {
    if (new.target) {
      throw new Error('The Qiniu provider function cannot be called with the new keyword.')
    }

    return createChatModel(modelId)
  }

  provider.specificationVersion = 'v3' as const
  provider.languageModel = createChatModel
  provider.chat = createChatModel
  provider.embeddingModel = createEmbeddingModel
  provider.imageModel = createImageModel

  return provider
}

export const qiniu = createQiniu()

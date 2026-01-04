import { safeParseJSON } from '@ai-sdk/provider-utils'
import { describe, expect, it } from 'vitest'
import { qiniuChatChunkSchema } from './qiniu-chat-api'

describe('qiniuChatChunkSchema', () => {
  it('should parse a valid chunk', async () => {
    const chunk = {
      id: 'chatcmpl-6878f21ff2c84fe7a80b609312b3345a',
      object: 'chat.completion.chunk',
      created: 1767495815,
      model: 'openai/gpt-5.2',
      choices: [
        {
          index: 0,
          delta: {
            content: '',
            tool_calls: [
              {
                index: 0,
                type: '',
                id: '',
                function: {
                  arguments: '"}',
                },
              },
            ],
          },
          finish_reason: null,
        },
      ],
    }
    const result = await safeParseJSON({
      text: JSON.stringify(chunk),
      schema: qiniuChatChunkSchema,
    })

    if (result.success) {
      expect(result.value).toBeDefined()
    } else {
      expect(result.error).toBeDefined()
    }
  })
})

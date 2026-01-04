import { createJsonErrorResponseHandler } from '@ai-sdk/provider-utils'
import z from 'zod'

export const qiniuErrorDataSchema = z.object({
  error: z.object({
    message: z.string(),
    type: z.string(),
    param: z.string().nullish(),
    code: z.string().nullish(),
  }),
})

export type QiniuErrorData = z.infer<typeof qiniuErrorDataSchema>

export const qiniuFailedResponseHandler = createJsonErrorResponseHandler({
  errorSchema: qiniuErrorDataSchema,
  errorToMessage: (data) => data.error.message,
})

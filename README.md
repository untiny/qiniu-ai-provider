# AI SDK - 七牛云提供商

七牛云提供商为[AI SDK](https://ai-sdk.dev/docs) 提供语言模型支持，用于七牛云聊天 API。

## 安装

七牛云提供商可在`@untiny/qiniu-ai-provider`模块中找到。您可以通过以下命令安装：

```bash
npm i @untiny/qiniu-ai-provider
```

## 提供商实例

您可以从`@untiny/qiniu-ai-provider`导入默认的提供商实例`qiniu`：

```ts
import { qiniu } from '@untiny/qiniu-ai-provider';
```

## 示例

```ts
import { qiniu } from '@untiny/qiniu-ai-provider';
import { generateText } from 'ai';

const { text } = await generateText({
  model: qiniu('openai/gpt-5.2'),
  prompt: '写一份适合4人食用的素食千层面食谱。',
});
```
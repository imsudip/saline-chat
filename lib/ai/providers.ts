// import { createOpenAI } from "@ai-sdk/openai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from "ai";
import { isTestEnvironment } from "../constants";

// const openaiprovider = createOpenAI({
//   apiKey: process.env.OPEN_AI_API_KEY,
// });

const nanoGptProvider = createOpenAICompatible({
  name: "nanogpt",
  apiKey: process.env.NANO_GPT_API_KEY,
  baseURL: "https://nano-gpt.com/api/v1",
});

export const myProvider = isTestEnvironment
  ? (() => {
      const {
        artifactModel,
        chatModel,
        reasoningModel,
        titleModel,
      } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "chat-model-reasoning": reasoningModel,
          "title-model": titleModel,
          "artifact-model": artifactModel,
        },
      });
    })()
  : customProvider({
      fallbackProvider: nanoGptProvider,
      languageModels: {
        "chat-model": nanoGptProvider("gpt-5-mini"),
        "chat-model-reasoning": wrapLanguageModel({
          model: nanoGptProvider("gpt-5-mini"),
          middleware: extractReasoningMiddleware({ tagName: "think" }),
        }),
        "title-model": nanoGptProvider("gpt-5-mini"),
        "artifact-model": nanoGptProvider("gpt-5-mini"),
      },
    });

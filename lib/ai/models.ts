export const DEFAULT_CHAT_MODEL: string = "chat-model";

export type ChatModel = {
  id: string;
  name: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "chat-model",
    name: "Grok Vision",
    description: "Advanced multimodal model with vision and text capabilities",
  },
  {
    id: "chat-model-reasoning",
    name: "Grok Reasoning",
    description:
      "Uses advanced chain-of-thought reasoning for complex problems",
  },
  {
    id: "deepseek-v3-0324",
    name: "DeepSeek Chat V3 0324",
    description: "Advanced chat model with enhanced context understanding",
  },
  // DeepSeek V3.2 Exp Thinking Original	deepseek-v3.2-exp-thinking-original
  {
    id: "deepseek-v3.2-exp-thinking-original",
    name: "DeepSeek V3.2 Exp Thinking Original",
    description: "Experimental model for advanced reasoning and thinking tasks",
  },
];

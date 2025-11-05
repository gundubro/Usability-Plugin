export interface LLMParams {
  system: string;
  user: string;
  maxTokens?: number;
}

export interface LLM {
  name: string;
  complete(params: LLMParams): Promise<string>;
}

export async function getLLM(): Promise<LLM> {
  const provider = (import.meta.env.VITE_LLM_PROVIDER || "openai").toLowerCase();
  
  if (provider === "anthropic") {
    return (await import("./anthropic")).default;
  }
  if (provider === "local") {
    return (await import("./local")).default;
  }
  
  return (await import("./openai")).default;
}

export function safeJsonParse<T>(jsonString: string, fallback: T): T {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Failed to parse JSON:", error);
    return fallback;
  }
}

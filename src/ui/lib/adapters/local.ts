import { LLM, LLMParams } from "./llm";

const local: LLM = {
  name: "Local",
  async complete(params: LLMParams): Promise<string> {
    const apiBase = import.meta.env.VITE_API_BASE || "http://localhost:11434";
    
    try {
      const response = await fetch(`${apiBase}/api/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama2",
          prompt: `${params.system}\n\n${params.user}`,
          stream: false,
          options: {
            temperature: 0.3,
            num_predict: params.maxTokens || 1500
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Local API error: ${response.status}`);
      }

      const data = await response.json();
      return data.response || "";
    } catch (error) {
      console.error("Local API error:", error);
      throw new Error("Failed to get response from local LLM");
    }
  }
};

export default local;

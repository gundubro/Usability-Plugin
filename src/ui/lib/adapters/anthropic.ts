import { LLM, LLMParams } from "./llm";

const anthropic: LLM = {
  name: "Anthropic",
  async complete(params: LLMParams): Promise<string> {
    const apiBase = import.meta.env.VITE_API_BASE || "https://api.anthropic.com/v1";
    
    try {
      const response = await fetch(`${apiBase}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY || "",
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: "claude-3-sonnet-20240229",
          max_tokens: params.maxTokens || 1500,
          messages: [
            { role: "user", content: `${params.system}\n\n${params.user}` }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`Anthropic API error: ${response.status}`);
      }

      const data = await response.json();
      return data.content[0]?.text || "";
    } catch (error) {
      console.error("Anthropic API error:", error);
      throw new Error("Failed to get response from Anthropic");
    }
  }
};

export default anthropic;

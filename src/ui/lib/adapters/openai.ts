import { LLM, LLMParams } from "./llm";

const openai: LLM = {
  name: "OpenAI",
  async complete(params: LLMParams): Promise<string> {
    const apiBase = import.meta.env.VITE_API_BASE || "https://api.openai.com/v1";
    
    try {
      const response = await fetch(`${apiBase}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_OPENAI_API_KEY || ""}`,
        },
        body: JSON.stringify({
          model: "gpt-4",
          messages: [
            { role: "system", content: params.system },
            { role: "user", content: params.user }
          ],
          max_tokens: params.maxTokens || 1500,
          temperature: 0.3
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || "";
    } catch (error) {
      console.error("OpenAI API error:", error);
      throw new Error("Failed to get response from OpenAI");
    }
  }
};

export default openai;

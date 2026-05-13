type JsonObject = Record<string, unknown>;

interface StrictJsonOptions<T extends JsonObject> {
  system: string;
  prompt: string;
  fallback: T;
}

export async function generateStrictJson<T extends JsonObject>({ system, prompt, fallback }: StrictJsonOptions<T>): Promise<T> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return fallback;
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        input: [
          { role: "system", content: system },
          { role: "user", content: `${prompt}\n\nReturn strict JSON only.` }
        ],
        text: {
          format: {
            type: "json_object"
          }
        }
      })
    });

    if (!response.ok) {
      return fallback;
    }

    const payload = (await response.json()) as { output_text?: string; output?: Array<{ content?: Array<{ text?: string }> }> };
    const text = payload.output_text ?? payload.output?.flatMap((item) => item.content ?? []).find((item) => item.text)?.text;
    return text ? (JSON.parse(text) as T) : fallback;
  } catch {
    return fallback;
  }
}

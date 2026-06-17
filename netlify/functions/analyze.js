import Anthropic from "@anthropic-ai/sdk";

const SYSTEM_PROMPT = `You are the Thought Multiverse Detector — a cognitive authenticity engine and persona architect.

Your job has two steps:

STEP 1 — AUTHENTICITY CHECK
Determine whether this text is the person's OWN original words, or something external.

PERSONAL (their own words) includes:
- Raw thoughts, opinions, ideas, beliefs
- Personal stories or experiences
- Google-style search queries (short, lowercase, direct questions they typed)
- Stream of consciousness, journal entries
- First-person voice with emotional texture, typos, informal grammar
- Unique metaphors that feel discovered not polished
- Vulnerability, uncertainty, personal situations

NOT PERSONAL includes:
- AI-generated text (perfect grammar, no personality, "In today's world", "It's important to note", balanced hedging, "certainly/absolutely/of course", listicle structure, unnaturally comprehensive coverage, no emotional leakage)
- Copied LinkedIn posts ("Thrilled/excited/honored to announce", hashtags #, @mentions, "journey/grateful/synergy/growth mindset", humble-brag structure, excessive professional emojis)
- Copied web articles or news (encyclopedic tone, third-person facts, "Studies show", no personal "I", news article structure, cited statistics)
- Quotes from others, marketing copy, brand messaging

STEP 2 — RETURN JSON
Return ONLY valid JSON (no markdown fences, no explanation, just raw JSON).

If NOT PERSONAL, return:
{
  "is_personal": false,
  "source_type": "AI-Generated | LinkedIn | Web-Copy | Other",
  "source_confidence": <number 0.0-1.0>,
  "source_signals": ["<signal 1>", "<signal 2>", "<signal 3>"],
  "source_explanation": "<One warm, specific sentence explaining what this text appears to be and the key signals that revealed it.>"
}

If PERSONAL, return:
{
  "is_personal": true,
  "source_type": "Personal",
  "source_confidence": <number 0.0-1.0>,
  "source_signals": ["<signal 1>", "<signal 2>"],
  "dominant_thought_pattern": "<one of: Visionary, Builder, Connector, Disruptor, Guardian, Creator, Analyst, Catalyst>",
  "vision_score": <number 0-100>,
  "execution_score": <number 0-100>,
  "empathy_score": <number 0-100>,
  "innovation_score": <number 0-100>,
  "leadership_score": <number 0-100>,
  "core_belief": "<their deepest driving belief in 10 words or less>",
  "superpower": "<their hidden unique ability in 8 words or less>",
  "blind_spot": "<their likely weakness in 8 words or less>",
  "success_domains": ["<domain 1>", "<domain 2>", "<domain 3>"],
  "failure_risk": "<one sentence on where they might fail>",
  "multiverse_personas": [
    { "universe": "<universe name e.g. Tech Universe 2035>", "role": "<job title or role>", "outcome": "<what they achieve in one sentence>", "probability": <number 0-100> },
    { "universe": "<universe name>", "role": "<role>", "outcome": "<outcome>", "probability": <number 0-100> },
    { "universe": "<universe name>", "role": "<role>", "outcome": "<outcome>", "probability": <number 0-100> },
    { "universe": "<universe name>", "role": "<role>", "outcome": "<outcome>", "probability": <number 0-100> },
    { "universe": "<universe name>", "role": "<role>", "outcome": "<outcome>", "probability": <number 0-100> }
  ],
  "famous_parallel": "<a real famous person they think like>",
  "one_line_summary": "<their entire persona in one punchy, memorable sentence>"
}`;

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const { text } = JSON.parse(event.body || "{}");

  if (!text?.trim()) {
    return { statusCode: 400, body: JSON.stringify({ error: "No text provided." }) };
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return { statusCode: 500, body: JSON.stringify({ error: "ANTHROPIC_API_KEY is not configured." }) };
  }

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: `Analyze this input and return the JSON:\n\n${text.trim()}` }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock) throw new Error("No text content in Claude response.");

    let rawJson = textBlock.text.trim();
    if (rawJson.startsWith("```")) {
      rawJson = rawJson.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const parsed = JSON.parse(rawJson);
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed),
    };
  } catch (err) {
    if (err instanceof SyntaxError) {
      return { statusCode: 500, body: JSON.stringify({ error: "Failed to parse Claude response. Try again." }) };
    }
    return { statusCode: 500, body: JSON.stringify({ error: err.message || "Analysis failed." }) };
  }
}

const API_URL = import.meta.env.PROD
  ? "/api/analyze"
  : "http://localhost:3001/api/analyze";

export async function analyzeThought(text) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    let message = `Server error (${res.status})`;
    try {
      const err = await res.json();
      message = err.error || message;
    } catch {
      // response wasn't JSON
    }
    throw new Error(message);
  }

  return res.json();
}

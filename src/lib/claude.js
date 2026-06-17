const API_BASE = "http://localhost:3001";

export async function analyzeThought(text) {
  const res = await fetch(`${API_BASE}/api/analyze`, {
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

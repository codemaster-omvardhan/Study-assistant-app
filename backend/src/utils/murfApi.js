import fetch from "node-fetch";
const MURF_API_KEY = process.env.MURF_API_KEY;

export async function textToSpeech(text, voiceId = "en_us_male") {
  const res = await fetch("https://api.murf.ai/v1/speech/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": MURF_API_KEY,
    },
    body: JSON.stringify({ voiceId, text, format: "mp3" }),
  });
  const data = await res.json();
  return data.audioUrl;
}

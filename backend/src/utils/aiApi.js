import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function summarizeText(text) {
  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini", // or Gemini API
    messages: [
      { role: "system", content: "Summarize this text clearly for a student." },
      { role: "user", content: text }
    ],
  });
  return res.choices[0].message.content;
}

export async function answerQuestion(context, question) {
  const res = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      { role: "system", content: "You are a study assistant." },
      { role: "user", content: `Context: ${context}\n\nQuestion: ${question}` }
    ],
  });
  return res.choices[0].message.content;
}

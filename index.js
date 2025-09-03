import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const movieReview = `
Damien Chazelle’s La La Land is a dazzling mix of old-school Hollywood charm and modern-day realism. At first glance, it’s a musical about two dreamers — Sebastian (Ryan Gosling), a struggling jazz musician, and Mia (Emma Stone), an aspiring actress. But beneath the glitter and catchy tunes lies a poignant story about ambition, sacrifice, and the bittersweet choices that shape our lives.
The film’s opening sequence on a jammed Los Angeles freeway sets the tone: vibrant, chaotic, and bursting with energy. Gosling and Stone’s chemistry is effortless, their characters believable, flawed, and relatable. The cinematography by Linus Sandgren paints LA like a dreamscape — glowing sunsets, starry skies, and surreal dance numbers that blur fantasy with reality.
What truly makes La La Land unforgettable is its ending. Without giving spoilers, it dares to be honest about how love and dreams don’t always coexist perfectly. Instead of leaving you crushed, it leaves you thoughtful — celebrating both what was gained and what was lost. 
`;

const summarizeMovieReview = async () => {
  const instruction = "You are a helpful assistant that summarizes reviews.";
  const prompt = `Your task is to summarize the following movie review in 1-2 bullet points: 
  review: ${movieReview}
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: instruction,
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.5,
  });

  const summary = response.choices[0].message.content;
  console.log(summary);
};

summarizeMovieReview();

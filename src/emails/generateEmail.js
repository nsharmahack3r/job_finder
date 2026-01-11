import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateColdEmail({ job, resume }) {
  const prompt = `
Write a concise, professional cold email applying for a ${job.role} role.

Candidate:
- Name: ${resume.name}
- Experience: ${resume.experience}
- Skills: ${resume.skills.join(", ")}

Job Description:
${job.description}

Rules:
- Max 120 words
- Confident, human tone
- No buzzwords
- End with a soft CTA
`;

  const schema = {
    type: SchemaType.OBJECT,
    properties: {
      subject: { type: SchemaType.STRING },
      body: { type: SchemaType.STRING },
    },
    required: ["subject", "body"],
  };

  // UPDATED: Changed from 'gemini-1.5-flash' to 'gemini-2.5-flash'
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    if (!text) {
      throw new Error("Gemini returned empty response");
    }

    return JSON.parse(text);
  } catch (error) {
    console.error("Email generation failed:", error);
    throw error;
  }
}

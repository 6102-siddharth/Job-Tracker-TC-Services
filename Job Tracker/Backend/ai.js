const OpenAI = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports = async function (fastify) {
  fastify.post("/match", async (req) => {
    const { resume, job } = req.body;
    if (!resume || !job) {
  return { score: 0, skills: [], reason: "Both resume and job description are undefined, making comparison impossible." };
}

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Return ONLY valid JSON." },
        {
          role: "user",
          content: `
Compare resume and job.

Resume:
${resume}

Job:
${job}

Return ONLY JSON:
{
  "score": number,
  "skills": [],
  "reason": ""
}
`
        }
      ]
    });

    try {
      return JSON.parse(response.choices[0].message.content);
    } catch {
      return { score: 0, skills: [], reason: "AI parsing failed" };
    }
  });
};

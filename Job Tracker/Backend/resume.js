const multer = require("fastify-multer");
const pdf = require("pdf-parse");

let resumeText = "";

module.exports = async function (fastify) {
  fastify.register(multer.contentParser);

  fastify.post(
    "/upload-resume",
    { preHandler: multer().single("resume") },
    async (req, reply) => {
      if (!req.file) {
        return reply.code(400).send({ error: "No file uploaded" });
      }

      if (req.file.mimetype === "application/pdf") {
        const data = await pdf(req.file.buffer);
        resumeText = data.text;
      } else {
        resumeText = req.file.buffer.toString();
      }

      return { message: "Resume uploaded successfully" };
    }
  );

  fastify.get("/resume", async () => ({ resumeText }));
};

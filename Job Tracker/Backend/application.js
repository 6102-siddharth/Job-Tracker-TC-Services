let applications = [];
let id = 1;

module.exports = async function (fastify) {
  fastify.post("/apply", async (req) => {
    const app = { id: id++, ...req.body, status: "Applied", date: new Date() };
    applications.push(app);
    return app;
  });

  fastify.get("/applications", async () => applications);

  fastify.put("/applications/:id", async (req) => {
    const app = applications.find(a => a.id == req.params.id);
    if (app) app.status = req.body.status;
    return app;
  });
};

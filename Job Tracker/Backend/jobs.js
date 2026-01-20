const jobs = [
    {
  id: 1,
  title: "React Developer",
  company: "TechSoft",
  location: "Remote",
  workMode: "Remote",
  jobType: "Full-time",
  skills: ["React", "JavaScript"],
  postedDate: "2026-01-10",
  description: "React developer with hooks and APIs",
  url: "https://techsoft.example.com/apply"

    // id: 1,
    // title: "React Developer",
    // company: "TechSoft",
    // location: "Remote",
    // workMode: "Remote",
    // jobType: "Full-time",
    // skills: ["React", "JavaScript"],
    // postedDate: "2026-01-10",
    // description: "React developer with hooks and APIs"
  },
  {
    id: 2,
    title: "Node.js Intern",
    company: "CodeLabs",
    location: "Pune",
    workMode: "On-site",
    jobType: "Internship",
    skills: ["Node.js", "Express"],
    postedDate: "2026-01-12",
    description: "Backend intern using Node.js"
  }
];

module.exports = async function (fastify) {
  fastify.get("/jobs", async () => jobs);
};

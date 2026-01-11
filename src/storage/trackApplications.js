import fs from "fs";

const FILE = "applications.csv";

export function track(job) {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "company,role,email,jobUrl,date\n");
  }

  const row = `${job.company},${job.role},${job.careersEmail},${
    job.jobUrl
  },${new Date().toISOString()}\n`;
  fs.appendFileSync(FILE, row);
}

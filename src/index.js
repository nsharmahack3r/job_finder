import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { searchJobs } from "./jobs/searchJobs.js";
import { generateColdEmail } from "./emails/generateEmail.js";
import { sendEmail } from "./emails/sendEmail.js";
import { track } from "./storage/trackApplications.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Absolute path to resume
const resumePath = path.join(__dirname, "./resume/resumeProfile.json");

const resume = JSON.parse(fs.readFileSync(resumePath, "utf-8"));

async function run() {
  const jobs = await searchJobs();

  for (const job of jobs) {
    const email = await generateColdEmail({ job, resume });

    await sendEmail({
      to: job.careersEmail,
      subject: email.subject,
      body: email.body,
    });

    track(job);
    console.log(`Applied to ${job.company}`);
  }
}

run().catch(console.error);

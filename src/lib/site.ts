import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/portfolio";

export const site = new URL(
  process.env.SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.NODE_ENV === "production"
        ? "https://portfolio-mq99.onrender.com"
        : "http://localhost:3000"),
);
export function resumeFile() {
  return profile.resume && existsSync(path.join(process.cwd(), "public", profile.resume))
    ? profile.resume
    : null;
}

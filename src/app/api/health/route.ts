import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getEmailConfigStatus } from "@/lib/email";
import { isMongoConfigured } from "@/lib/db/mongodb";

export const runtime = "nodejs";

export async function GET() {
  const resumePath = path.join(process.cwd(), "public", "Akshitha_Anand_Resume.pdf");
  let resumeAvailable = false;
  try {
    const stat = await fs.stat(resumePath);
    resumeAvailable = stat.isFile() && stat.size > 0;
  } catch {
    resumeAvailable = false;
  }

  const emailStatus = getEmailConfigStatus();

  return NextResponse.json(
    {
      ok: true,
      mongoConfigured: isMongoConfigured(),
      emailConfigured: emailStatus.configured,
      resumeAvailable,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const RESUME_PATH = path.join(process.cwd(), "public", "Akshitha_Anand_Resume.pdf");

export async function GET() {
  try {
    const stat = await fs.stat(RESUME_PATH);
    if (!stat.isFile() || stat.size === 0) {
      return NextResponse.json(
        {
          ok: false,
          available: false,
          error: "Resume PDF is empty or missing at public/Akshitha_Anand_Resume.pdf.",
        },
        { status: 404 }
      );
    }

    const fileBuffer = await fs.readFile(RESUME_PATH);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Akshitha_Anand_Resume.pdf"',
        "Content-Length": String(fileBuffer.length),
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        available: false,
        error:
          "Resume PDF has not been placed at public/Akshitha_Anand_Resume.pdf yet.",
      },
      { status: 404 }
    );
  }
}

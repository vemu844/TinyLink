import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // Make sure this path exists

function generateCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export async function POST(req: Request) {
  const { url } = await req.json();

  try {
    new URL(url);
  } catch {
    return NextResponse.json({ error: "Invalid URL!" }, { status: 400 });
  }

  const code = generateCode();
  const finalCode = code;

  await prisma.link.create({
    data: { url, code: finalCode }
  });

  return NextResponse.json({ code: finalCode });
}

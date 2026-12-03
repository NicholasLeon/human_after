import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const width = searchParams.get("width") || "400";
  const height = searchParams.get("height") || "500";

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#1a1a1a"/>
      <rect x="10%" y="40%" width="80%" height="20%" fill="#333" rx="4"/>
      <rect x="20%" y="70%" width="60%" height="8%" fill="#555" rx="2"/>
      <text x="50%" y="50%" font-family="monospace" font-size="12" fill="#666" text-anchor="middle">
        VESSEL
      </text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

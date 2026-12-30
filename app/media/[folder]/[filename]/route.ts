import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";

import { getImagePath, type ImageFolder } from "@/lib/image-storage";
import { ALLOWED_FOLDERS, UUID_WEBP_REGEX } from "@/constants";

// export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      folder: string;
      filename: string;
    }>;
  }
) {
  try {
    const { folder, filename } = await params;

    if (
      !ALLOWED_FOLDERS.includes(folder as ImageFolder) ||
      !UUID_WEBP_REGEX.test(filename)
    ) {
      return new NextResponse("Not found", {
        status: 404,
      });
    }

    const filePath = getImagePath(
      folder as ImageFolder,
      filename
    );

    const image = await fs.readFile(filePath);

    return new NextResponse(new Uint8Array(image), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control":
          "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Image not found", {
      status: 404,
    });
  }
}
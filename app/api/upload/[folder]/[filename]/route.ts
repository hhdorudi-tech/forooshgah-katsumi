import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";

import {
  getImagePath,
  type ImageFolder,
} from "@/lib/image-storage";
import { ALLOWED_FOLDERS, UUID_WEBP_REGEX } from "@/constants";

// export const runtime = "nodejs";

export async function DELETE(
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
    // TODO: Verify authenticated admin permissions.

    const { folder, filename } = await params;

    if (
      !ALLOWED_FOLDERS.includes(folder as ImageFolder) ||
      !UUID_WEBP_REGEX.test(filename)
    ) {
      return NextResponse.json(
        { error: "Invalid image" },
        { status: 400 }
      );
    }

    const filePath = getImagePath(
      folder as ImageFolder,
      filename
    );

    await fs.unlink(filePath);

    return NextResponse.json({
      success: true,
      message: "Image deleted",
    });
  } catch {
    return NextResponse.json(
      { error: "Image not found" },
      { status: 404 }
    );
  }
}
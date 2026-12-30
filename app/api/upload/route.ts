import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

import {
  ensureImageDirectory,
  getImagePath,
  type ImageFolder,
} from "@/lib/image-storage";
import { ALLOWED_FOLDERS } from "@/constants";

// export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];


export async function POST(request: NextRequest) {
  try {
    // TODO: Verify Auth.js session and admin permissions here.

    const formData = await request.formData();

    const file = formData.get("file");
    const folder = formData.get("folder");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    if (
      typeof folder !== "string" ||
      !ALLOWED_FOLDERS.includes(folder as ImageFolder)
    ) {
      return NextResponse.json(
        { error: "Invalid upload folder" },
        { status: 400 },
      );
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported image format" },
        { status: 400 },
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image must be smaller than 5MB" },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Decode and re-encode the image.
    // This also prevents trusting the supplied file extension.
    const output = await sharp(buffer, {
      limitInputPixels: 40_000_000,
    })
      .rotate()
      .resize({
        width: 2000,
        height: 2000,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toBuffer();

    const metadata = await sharp(output).metadata();

    const id = randomUUID();
    const filename = `${id}.webp`;

    const imageFolder = folder as ImageFolder;

    await ensureImageDirectory(imageFolder);

    const destination = getImagePath(imageFolder, filename);

    await fs.writeFile(destination, output, {
      flag: "wx",
    });

    return NextResponse.json(
      {
        success: true,
        image: {
          id,
          filename,
          url: `/media/${imageFolder}/${filename}`,
          folder: imageFolder,
          width: metadata.width,
          height: metadata.height,
          size: output.length,
          format: "webp",
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Upload error:", error);

    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}

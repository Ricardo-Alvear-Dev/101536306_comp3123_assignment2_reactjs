import { unlink } from "node:fs/promises";
import path from "node:path";

export const deleteImage = async (imageUrl?: string) => {
  if (!imageUrl) return;

  const validPath = /^\/uploads\/[a-f0-9-]+\.(jpg|png|webp)$/i;

  if (!validPath.test(imageUrl)) return;

  const filename = path.basename(imageUrl);

  const filePath = path.resolve(process.cwd(), "uploads", filename);

  try {
    await unlink(filePath);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return;
    }

    console.error("Failed to remove image file");
  }
};


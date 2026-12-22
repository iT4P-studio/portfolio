import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import path from "node:path";

export const photosDir = path.join(process.cwd(), "public", "photos");
export const HIGHLIGHT_IMAGE_NAMES = [
  "1BDFE6AA-5262-4525-B2F7-D573C21D218A.jpeg",
  "F1_0107.jpg",
  "UK即納_00072.jpg",
  "UK即納_00090.jpg",
  "photo1.jpg",
];

export function listPhotos() {
  return readdirSync(photosDir, { withFileTypes: true })
    .filter(entry => entry.isFile() && /\.(jpe?g|png|webp)$/i.test(entry.name))
    .map(({ name: file }) => ({
      file,
      // Keep export paths independent of platform-specific Unicode normalization.
      thumbnail: createHash("sha256").update(file.normalize("NFC")).digest("hex").slice(0, 20) + ".webp",
    }));
}

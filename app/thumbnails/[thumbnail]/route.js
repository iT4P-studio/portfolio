import path from "node:path";
import sharp from "sharp";
import { HIGHLIGHT_IMAGE_NAMES, listPhotos, photosDir } from "../../photo/photoFiles";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listPhotos().map(({ thumbnail }) => ({ thumbnail }));
}

export async function GET(_request, { params }) {
  const { thumbnail } = await params;
  const photo = listPhotos().find(item => item.thumbnail === thumbnail);
  if (!photo) return new Response(null, { status: 404 });

  const size = HIGHLIGHT_IMAGE_NAMES.includes(photo.file)
    ? { width: 1280 }
    : { width: 576, height: 576, fit: "cover" };
  const image = await sharp(path.join(photosDir, photo.file))
    .rotate()
    .resize({ ...size, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  return new Response(image, { headers: { "Content-Type": "image/webp" } });
}

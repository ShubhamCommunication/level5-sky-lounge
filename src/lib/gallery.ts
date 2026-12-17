import fs from "fs";
import path from "path";

export interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export function getLogoSrc(): string | null {
  const imagesDir = path.join(process.cwd(), "public", "images");

  if (!fs.existsSync(imagesDir)) {
    return null;
  }

  const files = fs.readdirSync(imagesDir);
  const imageFiles = files
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return ALLOWED_EXTENSIONS.has(ext) && !file.startsWith(".");
    })
    .sort((a, b) => {
      const aIsLogo = a.toLowerCase().startsWith("logo");
      const bIsLogo = b.toLowerCase().startsWith("logo");
      if (aIsLogo && !bIsLogo) return -1;
      if (!aIsLogo && bIsLogo) return 1;
      return a.localeCompare(b);
    });

  if (imageFiles.length === 0) {
    return null;
  }

  return `/images/${encodeURIComponent(imageFiles[0])}`;
}

export function getGalleryImages(): GalleryImage[] {
  const galleryDir = path.join(process.cwd(), "public", "gallery");

  if (!fs.existsSync(galleryDir)) {
    return [];
  }

  const files = fs.readdirSync(galleryDir);

  return files
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return ALLOWED_EXTENSIONS.has(ext) && !file.startsWith(".");
    })
    .sort((a, b) => a.localeCompare(b))
    .map((file) => {
      const nameWithoutExt = path.basename(file, path.extname(file));
      const cleanTitle = nameWithoutExt
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

      return {
        src: `/gallery/${encodeURIComponent(file)}`,
        alt: `${cleanTitle} at Level 5 Sky Lounge, Regent Star Mall, Uttarpara`,
        title: cleanTitle,
      };
    });
}

export type GalleryImage = {
  src: string;
  alt: string;
  category: string;
  caption?: string;
  location?: string;
  aspect?: "portrait" | "landscape" | "square";
};

// Add authentic BirdersTribe photographs here as they become available.
// Place image files in /public/images and reference them as "/images/filename.jpg".
export const galleryImages: GalleryImage[] = [];

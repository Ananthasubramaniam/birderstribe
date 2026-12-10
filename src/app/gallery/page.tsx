import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/gallery-client";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore BirdersTribe's nature and bird photography gallery — birds, wetlands, forests, walks, and community moments.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}


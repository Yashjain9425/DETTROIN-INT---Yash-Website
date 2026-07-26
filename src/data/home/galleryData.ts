export interface GalleryCategory {
  title: string;
  subtitle: string;
  imageFallback: string;
}

export const galleryData: GalleryCategory[] = [
  {
    title: "Sports & Athletics",
    subtitle: "Building character",
    imageFallback: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Music & Arts",
    subtitle: "Fostering creativity",
    imageFallback: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Literature & Writing",
    subtitle: "Enhancing communication",
    imageFallback: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Enhancing communication",
    subtitle: "Encouraging innovation",
    imageFallback: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
  }
];

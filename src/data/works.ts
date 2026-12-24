import type { ImageMetadata } from "astro";
import type { WorkItem } from "../types/work";
import schoolVideo from "../assets/works/sekolah-alam-indonesia/compressO-sekolah-alam.webm?url";
import sentryCover from "../assets/projects/sentry.png";

const workImages = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/works/*/*.{avif,jpeg,jpg,png,webp}",
  { eager: true },
);

function imagesForWork(id: string): ImageMetadata[] {
  const images = Object.entries(workImages)
    .filter(([path]) => path.split("/").slice(-2, -1)[0] === id)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, module]) => module.default);

  if (images.length > 3) {
    throw new Error(`Work "${id}" has ${images.length} images; the gallery supports up to 3.`);
  }

  return !images.length && id === "dicoding-asah-capstone" ? [sentryCover] : images;
}

const workDetails: Omit<WorkItem, "images">[] = [
  {
    id: "sekolah-alam-indonesia",
    company: "sekolah alam indonesia",
    video: schoolVideo,
    role: "full stack developer",
    stack: [
      "next.js",
      "react",
      "tailwindcss",
      "sanity.io",
      "lenis",
      "framer-motion",
    ],
    type: "freelance",
    date: "oct 2025 - dec 2026",
    location: "indonesia",
    highlights: "Building a multilingual website for Sekolah Alam Indonesia with TanStack Start, React, and Sanity CMS. Focused on an immersive GSAP parallax experience with scroll-triggered animations, pinned sections, and interactive pages for the school’s programs, curriculum, and community.",
  },
  {
    id: "hospital-nursing-workload",
    company: "<undisclosed>",
    role: "full stack developer",
    stack: [
      "php",
      "laravel",
      "filament",
      "livewire",
      "tailwindcss",
      "mysql",
    ],
    type: "freelance",
    date: "dec 2025 - feb 2026",
    location: "indonesia",
    highlights: "Redesigned the database architecture of a growing hospital nursing workload application to support multiple hospitals and migrated its admin panel from Bootstrap to Filament, improving maintainability and development efficiency.",
  },
  {
    id: "dicoding-asah-capstone",
    company: "dicoding indonesia",
    role: "asah capstone leader",
    stack: [
      "typescript",
      "nestjs",
      "supabase",
      "postgresql",
      "linear",
      "agile",
      "machine learning",
    ],
    type: "volunteer",
    date: "oct 2025 - dec 2025",
    location: "remote",
    highlights: "Led a cross-functional team of five engineers across machine learning, backend, and frontend development to deliver a production-ready predictive maintenance system within three months by establishing agile workflows and coordinating end-to-end machine learning integration.",
  },
  {
    id: "stanford-code-in-place",
    company: "code in place, stanford university",
    role: "section leader",
    stack: [
      "python",
      "teaching",
      "mentoring",
    ],
    type: "volunteer",
    date: "apr 2025 - jun 2025",
    location: "remote",
    highlights: "Mentored more than 10 students in Python fundamentals through weekly lessons and collaborative projects, contributing to a 40% improvement in assessment scores and increased course engagement.",
  },
];

export const works: WorkItem[] = workDetails.map((work) => ({
  ...work,
  images: imagesForWork(work.id),
}));

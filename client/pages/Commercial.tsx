import ProjectGalleryPage, { type GalleryProject } from "@/components/ProjectGalleryPage";

const projects: GalleryProject[] = [
  { src: "/optimized/CommercialProject1.jpg", alt: "Commercial building exterior and entrance", width: 1920, height: 1080 },
  { src: "/optimized/CommercialProject6.jpg", alt: "Executive office with marble walls and visitor seating", width: 1920, height: 1080 },
  { src: "/optimized/CommercialProject2.jpg", alt: "Commercial campus with landscaped grounds", width: 1920, height: 1440 },
  { src: "/optimized/CommercialProject7.jpg", alt: "Reception with stone counters and timber finishes", width: 1920, height: 1080 },
  { src: "/optimized/CommercialProject3.jpg", alt: "Commercial architecture and exterior detailing", width: 1920, height: 1279 },
  { src: "/optimized/CommercialProject8.jpg", alt: "Visitor lounge with patterned seating", width: 1280, height: 1920 },
  { src: "/optimized/CommercialProject4.jpg", alt: "Commercial building and surrounding landscape", width: 1920, height: 1280 },
  { src: "/optimized/CommercialProject9.jpg", alt: "Shared office workspace with suspended lighting", width: 1920, height: 1112 },
  { src: "/optimized/CommercialProject5.jpg", alt: "Commercial project architectural details", width: 1280, height: 1920 },
  { src: "/optimized/CommercialProject10.jpg", alt: "Office reception and waiting area", width: 1920, height: 1080 },
];

export default function Commercial() {
  return (
    <ProjectGalleryPage
      title="Commercial"
      heading="Explore Our Commercial Projects"
      description="Purpose-driven spaces that balance practicality with strong visual identity, creating environments that support growth, interaction, and impact."
      banner="/optimized/Residential-bg2.jpg"
      bannerAlt="Commercial architecture by Shreenda Architects"
      projects={projects}
    />
  );
}
import ProjectGalleryPage, { type GalleryProject } from "@/components/ProjectGalleryPage";

const projects: GalleryProject[] = [
  { src: "/optimized/InteriorProject17.jpg", alt: "Interior design with considered materials and lighting", width: 1280, height: 1920 },
  { src: "/optimized/InteriorProject18.jpg", alt: "Contemporary interior with warm finishes", width: 1920, height: 1280 },
  { src: "/optimized/InteriorProject19.jpg", alt: "Interior space with coordinated furniture and finishes", width: 1920, height: 1280 },
  { src: "/optimized/InteriorProject4.jpg", alt: "Interior architecture and furnishing details", width: 1920, height: 1325 },
  { src: "/optimized/InteriorProject14.jpg", alt: "Stairwell with a timber ceiling and suspended pendant lights", width: 1280, height: 1920 },
  { src: "/optimized/InteriorProject15.jpg", alt: "Contemporary interior with layered textures", width: 1920, height: 1484 },
  { src: "/optimized/InteriorProject16.jpg", alt: "Interior with coordinated lighting and material finishes", width: 1920, height: 1407 },
  { src: "/optimized/InteriorProject13.jpg", alt: "Interior space designed around light and texture", width: 1920, height: 1281 },
  { src: "/optimized/InteriorProject9.jpg", alt: "Lounge seating framed by curved wall details and warm lighting", width: 1278, height: 1920 },
  { src: "/optimized/InteriorProject10.jpg", alt: "Interior furnishing and architectural details", width: 1280, height: 1920 },
  { src: "/optimized/InteriorProject11.jpg", alt: "Contemporary interior design by Shreenda Architects", width: 1920, height: 1280 },
  { src: "/optimized/InteriorProject12.jpg", alt: "Interior details with a coordinated material palette", width: 1280, height: 1920 },
];

export default function Interior() {
  return (
    <ProjectGalleryPage
      title="Interior Design"
      heading="Explore Our Interior Projects"
      description="Spaces shaped from within, where textures, light, and layout work together to create an atmosphere that feels both refined and intuitive."
      banner="/optimized/Interior-bg.jpg"
      bannerAlt="Interior design by Shreenda Architects"
      projects={projects}
    />
  );
}
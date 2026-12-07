import ProjectGalleryPage, { type GalleryProject } from "@/components/ProjectGalleryPage";

const projects: GalleryProject[] = [
  { src: "/optimized/viz1.jpg", alt: "3D visualization of a classical villa with a landscaped entrance and boundary wall", width: 1920, height: 1011 },
  { src: "/optimized/viz4.jpg", alt: "3D visualization of a contemporary corner residence beside a rain-washed street", width: 1920, height: 1409 },
  { src: "/optimized/viz2.jpg", alt: "Classical white villa with columns, curved balconies and a formal garden", width: 1920, height: 1080 },
  { src: "/optimized/do-bg2.jpg", alt: "Corner perspective of a modern residence with timber cladding and warm exterior lighting", width: 1920, height: 1396 },
  { src: "/optimized/viz3.jpg", alt: "Multi-storey residential visualization with a tall timber facade and illuminated balconies", width: 1728, height: 1920 },
  { src: "/optimized/VisualizationProject1.jpg", alt: "Contemporary apartment tower with projecting balconies", width: 1920, height: 1920 },
  { src: "/optimized/VisualizationProject2.jpg", alt: "Modern glass-fronted residence overlooking a swimming pool at dusk", width: 1920, height: 1920 },
  { src: "/optimized/VisualizationProject3.jpg", alt: "Poolside residence with broad roof overhangs and outdoor seating", width: 1920, height: 1920 },
  { src: "/optimized/VisualizationProject4.jpg", alt: "Multi-level contemporary home with solar panels and landscaped terraces", width: 1920, height: 1920 },
];

export default function Visualization() {
  return (
    <ProjectGalleryPage
      title="3D Visualization"
      heading="Explore Our 3D Visualization Projects"
      description="Bringing concepts to life through immersive visuals that capture depth, detail, and realism, offering a clear and compelling preview of the final design."
      banner="/optimized/viz-bg1.jpg"
      bannerAlt="Interior visualization with natural light, timber finishes and contemporary furniture"
      projects={projects}
    />
  );
}

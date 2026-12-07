import Footer from "@/components/Footer";
import SiteNavigation from "@/components/SiteNavigation";
import { useSectionReveal } from "@/hooks/use-section-reveal";

export type GalleryProject = { src: string; alt: string; width: number; height: number };

const residentialProjects: GalleryProject[] = [
  { src: "/optimized/ResidentialProject1.jpg", alt: "Contemporary residence with timber cladding, glass balconies and a landscaped entrance", width: 1920, height: 1536 },
  { src: "/optimized/ElevationProject2.jpg", alt: "Multi-storey residence with a tall timber feature and illuminated balconies", width: 1728, height: 1920 },
  { src: "/optimized/ResidentialProject2.jpg", alt: "Classical white villa with columns and an ornamental balcony", width: 1920, height: 1080 },
  { src: "/optimized/ResidentialProject3.jpg", alt: "Contemporary residential elevation with glass balconies and warm exterior finishes", width: 1920, height: 1243 },
  { src: "/optimized/ResidentialProject4.jpg", alt: "Modern corner residence with a landscaped frontage", width: 1920, height: 1354 },
  { src: "/optimized/ResidentialProject5.jpg", alt: "Multi-storey home with layered balconies and architectural lighting", width: 1920, height: 1415 },
  { src: "/optimized/ResidentialProject7.jpg", alt: "White villa framed by a garden and mature trees", width: 1920, height: 1438 },
  { src: "/optimized/ResidentialProject8.jpg", alt: "Pawar Residence with contemporary exterior detailing", width: 1920, height: 1176 },
];

function GalleryImage({ project, index }: { project: GalleryProject; index: number }) {
  const [ref, visible] = useSectionReveal();
  return (
    <figure ref={ref} className="residential-gallery__item" data-visible={visible} style={{ order: index }}>
      <img src={project.src} alt={project.alt} width={project.width} height={project.height} loading="lazy" decoding="async" />
    </figure>
  );
}

type ProjectGalleryPageProps = {
  title: string;
  heading?: string;
  description?: string;
  banner?: string;
  bannerAlt?: string;
  projects?: GalleryProject[];
};

export default function ProjectGalleryPage({
  title,
  heading = "Explore our Residential Projects",
  description = "Thoughtfully planned homes designed around everyday living, where comfort, functionality, and a sense of belonging come together effortlessly.",
  banner = "/optimized/Elevation3.jpg",
  bannerAlt = "Residential facade with timber panels, white walls and glass balconies",
  projects = residentialProjects,
}: ProjectGalleryPageProps) {
  return (
    <div className="content-page residential-gallery-page bg-black text-white font-inter">
      <header className="residential-gallery-hero relative">
        <img
          src={banner}
          alt={bannerAlt}
          className="residential-gallery-hero__image"
          loading="eager" fetchPriority="high" decoding="async"
        />
        <div className="residential-gallery-hero__shade" aria-hidden="true" />
        <SiteNavigation />
        <div className="residential-gallery-hero__heading"><h1>{title}</h1></div>
      </header>
      <main className="residential-gallery-main">
        <div className="residential-gallery-intro">
          <h2>{heading}</h2>
          <p>{description}</p>
        </div>
        <section className="residential-gallery" aria-label={`${title} project gallery`}>
          {[0, 1].map(column => (
            <div className="residential-gallery__column" key={column}>
              {projects.map((project, index) => index % 2 === column && (
                <GalleryImage key={project.src} project={project} index={index} />
              ))}
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

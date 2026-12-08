"use client";
import SiteNavigation from "@/components/SiteNavigation";
import { useSectionReveal } from "@/hooks/use-section-reveal";
import Footer from "@/components/Footer";
import { BiSolidRightArrow } from "react-icons/bi";
function ProjectPreviewGrid({ projects, visible }: {
  projects: { image: string; alt: string }[];
  visible: boolean;
}) {
  return (
    <div className={`grid grid-cols-2 gap-4 ${visible ? "animate-fadeUp" : "opacity-0"}`}>
      {projects.map(project => (
        <div key={project.image} className="aspect-square overflow-hidden group">
          <img src={project.image} alt={project.alt} loading="lazy" decoding="async"
            className="w-full h-full object-cover transition-transform duration-300" />
        </div>
      ))}
    </div>
  );
}

export default function OurServices() {

  const projects = [
    {
      id: 1,
      image: "/optimized/Commercial1.jpg", // apni image ka path daalein
      alt: "Interior space",
    },
    {
      id: 2,
      image: "/optimized/Commercial2.jpg",
      alt: "Commercial building exterior",
    },
    {
      id: 3,
      image: "/optimized/Commercial3.jpg",
      alt: "Landscape and lawn",
    },
    {
      id: 4,
      image: "/optimized/Commercial4.jpg",
      alt: "Office interior",
    },
  ];

  const projects1 = [
    {
      id: 1,
      image: "/optimized/Interior2.jpg",
      alt: "Bar and lounge interior",
    },
    {
      id: 2,
      image: "/optimized/Interior1.jpg",
      alt: "Arch doorway interior",
    },
    {
      id: 3,
      image: "/optimized/Interior3.jpg",
      alt: "Living room with chandelier",
    },
    {
      id: 4,
      image: "/optimized/Interior4.jpg",
      alt: "Modern kitchen",
    },
    {
      id: 5,
      image: "/optimized/Interior5.jpg",
      alt: "Bedroom with wooden panels",
    },
    {
      id: 6,
      image: "/optimized/Interior6.jpg",
      alt: "Luxury entrance hall",
    },
  ];

  const visualizationProjects = [
    { image: "/optimized/viz1.jpg", alt: "Modern tower building visualization" },
    { image: "/optimized/viz2.jpg", alt: "Luxury villa with pool visualization" },
    { image: "/optimized/viz3.jpg", alt: "Contemporary house with solar panels" },
    { image: "/optimized/viz4.jpg", alt: "Modern house with pool side view" },
  ];

  {/* Crafted Works */ }
  const [sectionRef1, visible1] = useSectionReveal();

  {/* Residential */ }
  const [sectionRef3, visible3] = useSectionReveal();

  {/* Commercial */ }
  const [sectionRef2, visible2] = useSectionReveal();

  {/* Interior */ }
  const [sectionRef4, visible4] = useSectionReveal();

  {/* 3D Visualization */ }
  const [sectionRef6, visible6] = useSectionReveal();

  return (
    <div className="content-page bg-black">
      <section className="bg-black text-white">

        {/* TOP BANNER IMAGE with NAVBAR on top */}
        <div className="page-banner relative w-full h-[369px]">
          <img loading="eager" fetchPriority="high" decoding="async"
            src="/optimized/services-bg.jpg"
            alt="Shreenda Architects projects"
            className="page-banner__image w-full h-full object-cover opacity-60"
          />
          <div className="page-banner__shade absolute inset-0 bg-black/40" aria-hidden="true" />
          <div className="page-banner__fade absolute inset-0" aria-hidden="true" style={{ background: 'linear-gradient(to bottom, transparent 50%, #000000)' }} />

          {/* Navbar — image ke upar */}
          <SiteNavigation />

          {/* About us text — center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="page-banner__title text-[40px] font-inter font-bold text-white tracking-wide mt-10">Our Projects</h1>
          </div>
        </div>
      </section>

      {/* Crafted Works */}
      <section ref={sectionRef1} className="bg-black text-white py-16 px-[var(--page-gutter)]">
        <div className="projects-intro flex items-center justify-between gap-16">

          {/* LEFT CONTENT */}
          <div className={`flex-1 max-w-[480px] ${visible1 ? "animate-fadeLeft" : "opacity-0"}`}>
            <h2 className="text-[60px] font-bold font-inter leading-tight mb-6">
              Crafted Works
            </h2>

            <p className="text-[22px] text-white font-inter font-medium leading-snug mb-6 max-w-[500px]">
              A reflection of our design philosophy across diverse spaces
            </p>

            <p className="text-[16px] text-[#B7B7B7] font-inter leading-relaxed max-w-[500px] mb-10">
              From thoughtfully designed homes to dynamic commercial
              environments, our projects reflect a seamless blend of creativity,
              functionality, and attention to detail.
            </p>

            {/* <div className="w-[533px] h-[1px] bg-[#868686]" /> */}
          </div>

          {/* RIGHT IMAGE */}
          <div className={`flex-1 flex justify-end ${visible1 ? "animate-fadeRight" : "opacity-0"}`}>
            <img loading="lazy" decoding="async"
              src="/optimized/crafted.jpg"
              alt="Crafted Works"
              className="w-[640px] h-[338px] object-cover rounded-[10px]"
            />
          </div>
        </div>
      </section>

      {/* Interior */}
      <section ref={sectionRef4} className="projects-overview bg-black py-20">
        {/* Heading */}
        <div className={`relative flex items-center justify-center mb-6 ${visible4 ? "animate-slideInTogether" : "opacity-0"}`}>
          <div className="absolute left-0 h-px bg-[#868686] w-[300px] ml-[123px] mt-10" />
          <h2 className="text-white text-[28px] font-medium font-inter tracking-wide">
            Interior Design
          </h2>
          <div className="absolute right-0 h-px bg-[#868686] w-[300px] mr-[123px] mt-10" />
        </div>

        {/* Description */}
        <p className={`text-[#B7B7B7] text-[16px] text-center font-inter leading-relaxed max-w-[400px] mx-auto mb-6 ${visible4 ? "animate-slideInTogether" : "opacity-0"}`}>
          Crafting refined interiors through careful selection of
          materials, lighting, and spatial harmony.
        </p>

        {/* Button */}
        <div className={`flex justify-center mb-16 md:px-[var(--page-gutter)] ${visible4 ? "animate-slideInTogether" : "opacity-0"}`}>
          <a href="/interior">
            <button className="flex items-center gap-2 border border-white text-black text-[16px] bg-white font-bold font-inter px-6 py-2.5 hover:bg-white hover:text-black transition-colors duration-200">
              View All Projects <BiSolidRightArrow className="text-[15px]" />
            </button>
          </a>
        </div>

        <div className="md:px-[var(--page-gutter)]">
          <ProjectPreviewGrid projects={projects1} visible={visible4} />
        </div>
      </section>

      {/* Residential */}
      <section ref={sectionRef3} aria-labelledby="residential-projects-title" className="bg-black text-white font-inter px-[var(--page-gutter)] py-20">
        <div className="project-section-heading flex items-end justify-between gap-6 mb-8">
          <div className={`residential-preview__copy max-w-xl ${visible3 ? "animate-fadeLeft" : "opacity-0"}`}>
            <h2 id="residential-projects-title">Residential Elevation</h2>
            <p>
              Designing homes that reflect personal lifestyles with a balance of comfort, functionality, and timeless aesthetics.
            </p>
          </div>
          <a href="/residential" className="residential-preview__button">
            View All Projects <BiSolidRightArrow aria-hidden="true" />
          </a>
        </div>
        <ProjectPreviewGrid visible={visible3} projects={[
          { image: "/optimized/Residential1.jpg", alt: "Contemporary residence with illuminated facade and timber screens" },
          { image: "/optimized/Residential2.jpg", alt: "Corner residence with glass balconies and white exterior" },
          { image: "/optimized/Residential3.jpg", alt: "Modern residence with timber screens and landscaped entrance" },
          { image: "/optimized/Residential4.jpg", alt: "Classical white villa with ornate balconies" },
          { image: "/optimized/Residential5.jpg", alt: "Modern two-storey home with a warm timber facade and balcony" },
        ]} />
      </section>
      {/* Commercial */}
      <section ref={sectionRef2} className="bg-black px-[var(--page-gutter)] py-20">
        {/* Header Row */}
        <div className="project-section-heading flex items-end justify-between gap-6 mb-8">
          {/* Left: Title + Description */}
          <div className={`max-w-xl text-left ${visible2 ? "animate-fadeLeft" : "opacity-0"}`}>
            <h2 className="text-white text-[28px] font-medium font-inter mb-6">
              Commercial Architecture and Interiors 
            </h2>
            <p className="text-[#B7B7B7] text-[16px] font-inter leading-relaxed">
              Creating dynamic spaces that enhance productivity and presence through thoughtful planning and impactful design.
            </p>
          </div>

          {/* Right: Button */}
          <a href="/commercial">
            <button className={`flex items-center gap-2 border border-white text-black bg-white text-[16px] font-bold font-inter px-5 py-3 hover:bg-white hover:text-black transition-colors duration-200 whitespace-nowrap ${visible2 ? "animate-fadeRight" : "opacity-0"}`}>
              View All Projects <BiSolidRightArrow className="text-[15px]" />
            </button>
          </a>
        </div>

        <ProjectPreviewGrid projects={projects} visible={visible2} />
      </section>

      {/* 3D visualization */}
      <section
        ref={sectionRef6}
        className="bg-black pt-20 pb-28"
        style={{ fontFamily: "'Inter', sans-serif", paddingInline: "var(--page-gutter)" }}
      >
        {/* Top row: Button left, Title + Description right */}
        <div className="project-section-heading project-section-heading--reverse flex justify-between items-end gap-6 mb-6">
          {/* Left: Button */}
          <a href="/visualization">
            <button className={`flex items-center gap-2 border border-white text-black text-[16px] font-bold font-inter bg-white px-5 py-2.5 hover:bg-white hover:text-black transition-colors duration-200 ${visible6 ? "animate-fadeLeft" : "opacity-0"}`}>
              View All Projects <BiSolidRightArrow className="text-[15px]" />
            </button>
          </a>

          {/* Right: Title + Description */}
          <div className={`text-left ${visible6 ? "animate-fadeRight" : "opacity-0"}`} style={{ maxWidth: "500px" }}>
            <h2 className="text-white text-[28px] font-medium font-inter mb-6">
              3D visualization
            </h2>
            <p className="text-[#B7B7B7] text-[16px] font-inter leading-relaxed">
              Bringing architectural concepts to life through realistic 3D renders
              that showcase design, materials, lighting, and spatial details.
            </p>
          </div>
        </div>

        <ProjectPreviewGrid projects={visualizationProjects} visible={visible6} />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}

import SiteNavigation from "@/components/SiteNavigation";
import { useSectionReveal } from "@/hooks/use-section-reveal";
import Footer from "@/components/Footer";

export default function AboutUs() {

  {/* What We Design */ }
  const [sectionRef1, visible1] = useSectionReveal();

  {/* Our Perspective */ }
  const [sectionRef2, visible2] = useSectionReveal();

  {/* Space */ }
  const [sectionRef3, visible3] = useSectionReveal();

  return (
    <div className="content-page bg-black">
      <section className="bg-black text-white">

        {/* TOP BANNER IMAGE with NAVBAR on top */}
        <div className="page-banner relative w-full h-[369px]">
          <img loading="eager" fetchPriority="high" decoding="async"
            src="/optimized/about-bg.jpg"
            alt="about banner"
            className="page-banner__image w-full h-full object-cover opacity-60"
          />
          <div className="page-banner__shade absolute inset-0 bg-black/40" aria-hidden="true" />
          <div className="page-banner__fade absolute inset-0" aria-hidden="true" style={{ background: 'linear-gradient(to bottom, transparent 50%, #000000)' }} />

          {/* Navbar — image ke upar */}
          <SiteNavigation />

          {/* About us text — center */}
          <div className="absolute inset-0 flex items-center justify-center animate-slideInTogether">
            <h1 className="page-banner__title text-[40px] font-inter font-bold text-white tracking-wide mt-10">About Us</h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="py-20 px-[var(--page-gutter)] animate-fadeUp">

          {/* BIG HEADING */}
          <h2 className="text-[40px] font-semibold font-inter text-center tracking-[0.25em] text-white mb-20 mt-6">
            Shaping Spaces with Purpose
          </h2>

          {/* THREE COLUMNS */}
          <div className="about-summary flex gap-0">

            {/* Column 1 */}
            <div className="flex-1 pr-10 border-r border-[#5C5C5C]">
              <h3 className="text-[22px] font-medium font-inetr text-[#B7B7B7] mb-4">Who We Are</h3>
              <p className="text-[16px] text-white font-inter leading-relaxed">
                We create spaces that balance visual refinement with meaningful experience,
                focusing on designs that feel both purposeful and enduring.
              </p>
            </div>

            {/* Column 2 */}
            <div className="flex-1 px-10 border-r border-[#5C5C5C]">
              <h3 className="text-[22px] font-medium font-inter text-[#B7B7B7] mb-4">What We Do</h3>
              <p className="text-[16px] text-white font-inter leading-relaxed">
                We work across architecture, interiors, and visualization, bringing ideas together to create
                spaces that are cohesive, functional, and thoughtfully designed.
              </p>
            </div>

            {/* Column 3 */}
            <div className="flex-1 pl-10">
              <h3 className="text-[22px] font-medium font-inter text-[#B7B7B7] mb-4">Our Approach</h3>
              <p className="text-[16px] text-white font-inter leading-relaxed">
                Our approach is rooted in simplicity and clarity, where materials, light, and spatial flow are
                carefully considered to shape timeless and practical environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we Design */}
      <section ref={sectionRef1} className="bg-black text-white">

        {/* Heading */}
        <div className="pt-20 pb-10 top-0 left-0 w-full flex justify-center">
          <h2 className={`text-[40px] font-inter font-semibold tracking-[0.3em] text-white ${visible1 ? "animate-slideInTogether" : "opacity-0"}`}>
            What We Design
          </h2>
        </div>

        {/* Image Grid with Hover Overlay */}
        <div className={`about-design relative w-full ${visible1 ? "animate-fadeUp" : "opacity-0"}`} style={{ height: '664px' }}>

          {/* Single Background Image */}
          <img loading="lazy" decoding="async" src="/optimized/do-bg2.jpg" className="absolute inset-0 w-full h-full object-cover" />

          <div className="absolute inset-0 bg-[#5C5C5C]/30" />

          {/* Shared rows keep headings aligned above descriptions of different lengths. */}
          <div className="absolute inset-0 grid grid-cols-5 grid-rows-[1fr_auto_auto]">

            {/* Column 1 */}
            <div className="relative group row-span-3 grid grid-rows-[subgrid] border-r border-[#868686] p-6 last:border-r-0 cursor-pointer">
              <div className="absolute inset-0 opacity-100 transition duration-700"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000)' }}
              />
              <div className="contents">
                <h3 className="relative row-start-2 text-[23px] font-bold font-inter">Residential</h3>
                <p className="relative row-start-3 text-[16px] text-[#B7B7B7] font-inter mt-1 max-w-[250px]">
                  We design homes that reflect individual lifestyles, blending comfort
                  and functionality <br />with a timeless sense of <br />space.
                </p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="relative group row-span-3 grid grid-rows-[subgrid] border-r border-[#868686] p-6 last:border-r-0 cursor-pointer">
              <div className="absolute inset-0 opacity-100 transition duration-700"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000)' }}
              />
              <div className="contents">
                <h3 className="relative row-start-2 text-[23px] font-bold font-inter">Commercial</h3>
                <p className="relative row-start-3 text-[16px] text-[#B7B7B7] font-inter mt-1 max-w-[250px]">
                  Our commercial spaces enhance productivity and presence through
                  thoughtful planning and strong design identity.
                </p>
              </div>
            </div>

            {/* Column 3 */}
            <div className="relative group row-span-3 grid grid-rows-[subgrid] border-r border-[#868686] p-6 last:border-r-0 cursor-pointer">
              <div className="absolute inset-0 opacity-100 transition duration-700"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000)' }}
              />
              <div className="contents">
                <h3 className="relative row-start-2 text-[23px] font-bold font-inter">Interior</h3>
                <p className="relative row-start-3 text-[16px] text-[#B7B7B7] font-inter mt-1 max-w-[250px]">
                  We create refined interiors where materials, lighting, <br />and layout
                  come together <br />in a balanced and cohesive <br />way.
                </p>
              </div>
            </div>

            {/* Column 4 */}
            <div className="relative group row-span-3 grid grid-rows-[subgrid] border-r border-[#868686] p-6 last:border-r-0 cursor-pointer">
              <div className="absolute inset-0 opacity-100 transition duration-700"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000)' }}
              />
              <div className="contents">
                <h3 className="relative row-start-2 text-[23px] font-bold font-inter">Elevation</h3>
                <p className="relative row-start-3 text-[16px] text-[#B7B7B7] font-inter mt-1 max-w-[250px]">
                  Our elevation designs define character and presence <br />through visually
                  striking <br />and well-proportioned <br />exteriors.
                </p>
              </div>
            </div>

            {/* Column 5 */}
            <div className="relative group row-span-3 grid grid-rows-[subgrid] border-r border-[#868686] p-6 last:border-r-0 cursor-pointer">
              <div className="absolute inset-0 opacity-100 transition duration-700"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000)' }}
              />
              <div className="contents">
                <h3 className="relative row-start-2 text-[23px] font-bold font-inter">3D Visualization</h3>
                <p className="relative row-start-3 text-[16px] text-[#B7B7B7] font-inter mt-1 max-w-[250px]">
                  We bring ideas to life <br />through detailed <br />visualizations, offering
                  a <br />clear and realistic <br />understanding of the space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Perspective */}
      <section ref={sectionRef2} className="bg-black text-white py-20">

        {/* Heading */}
        <div className={`text-center mb-20 ${visible2 ? "animate-slideInTogether" : "opacity-0"}`}>
          <h2 className="text-[60px] font-semibold font-inter mb-6">Our Perspective</h2>
          <p className="text-[22px] text-white font-medium font-inter max-w-4xl mx-auto leading-relaxed">
            We see every space as a story waiting to be shaped—where design is not just about
            how it looks, but how it feels, functions, and evolves over time.
          </p>
        </div>

        {/* Grid */}
        <div className="about-perspective grid grid-cols-2 gap-0 bg-[#121212] w-full py-16 px-[var(--page-gutter)]">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-16">

            {/* Our Mission */}
            <div className={`${visible2 ? "animate-fadeLeft" : "opacity-0"}`}>
              <div className="flex items-center gap-4 mb-3">
                <img loading="lazy" decoding="async" src="/value3.png" className="w-[86px] h-[86px] object-contain" />
                <h3 className="text-[24px] font-semibold tracking-[0.2em] font-inter">OUR MISSION</h3>
              </div>
              <p className="text-[16px] text-[#B7B7B7] font-inter leading-relaxed max-w-[491px]">
                To deliver well-crafted architectural and design solutions that balance creativity, functionality, and precision.
              </p>
              <div className="w-[300px] h-[1px] bg-[#5C5C5C] mt-6" />
            </div>

            {/* Our Values */}
            <div className={`${visible2 ? "animate-fadeLeft" : "opacity-0"}`}>
              <div className="flex items-center gap-4 mb-3">
                <img loading="lazy" decoding="async" src="/value2.png" className="w-[100px] h-[100px] object-contain" />
                <h3 className="text-[24px] font-semibold tracking-[0.2em] font-inter">OUR VALUES</h3>
              </div>
              <p className="text-[16px] text-[#B7B7B7] font-inter leading-relaxed max-w-[491px]">
                Driven by simplicity, detail, and purposeful design, with a focus on integrity and creativity.
              </p>
              <div className="w-[300px] h-[1px] bg-[#5C5C5C] mt-6" />
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-16 mt-16">

            {/* Our Vision */}
            <div className={`${visible2 ? "animate-fadeRight" : "opacity-0"}`}>
              <div className="flex items-center justify-end gap-4 mb-3">
                <h3 className="text-[24px] font-semibold tracking-[0.2em] font-inter">OUR VISION</h3>
                <img loading="lazy" decoding="async" src="/value4.png" className="w-[90px] h-[90px] object-contain" />
              </div>
              <p className="text-[16px] text-[#B7B7B7] font-inter leading-relaxed text-right">
                To create spaces that inspire, endure, and elevate <br className="hidden md:block" />
                everyday living through thoughtful and timeless design.
              </p>
              <div className="w-[300px] h-[1px] bg-[#5C5C5C] mt-6 ml-auto" />
            </div>

            {/* Our Strength */}
            <div className={`${visible2 ? "animate-fadeRight" : "opacity-0"}`}>
              <div className="flex items-center justify-end gap-4 mb-3">
                <h3 className="text-[24px] font-semibold tracking-[0.2em] font-inter">OUR STRENGTH</h3>
                <img loading="lazy" decoding="async" src="/value1.png" className="w-[90px] h-[90px] object-contain" />
              </div>
              <p className="text-[16px] text-[#B7B7B7] font-inter leading-relaxed text-right">
                Blending design and practicality to create cohesive and <br className="hidden md:block" />meaningful spaces.
              </p>
              <div className="w-[300px] h-[1px] bg-[#5C5C5C] mt-6 ml-auto" />
            </div>
          </div>
        </div>
      </section>

      <section ref={sectionRef3} className="about-tagline bg-black text-white min-h-[150px] px-[var(--page-gutter)] flex items-center justify-center">
        <p className={`text-[28px] text-[#868686] font-medium font-inter tracking-wide ${visible3 ? "animate-slideInTogether" : "opacity-0"}`}>
          Spaces That Feel as Good as They Look
        </p>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}

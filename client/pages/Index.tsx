"use client";
import SiteNavigation from "@/components/SiteNavigation";
import { useRef, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Footer from "@/components/Footer";
import { BiSolidRightArrow } from "react-icons/bi";
import { useCallback } from "react";

function ProjectOverlay({ title, desc, href, showDetails = true }: { title: string; desc: string; href: string; showDetails?: boolean }) {
  return (
    <div className="project-overlay absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
      {showDetails && (
        <>
          <h3 className="text-[36px] font-bold">{title}</h3>
          <p className="mt-2 px-4 text-[16px]">{desc}</p>
        </>
      )}
      <a href={href} aria-label={`View more ${title.toLowerCase()} projects`} className={`${showDetails ? "mt-4 " : ""}inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-3 text-[18px] font-medium leading-6 text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}>
        View More
        <BiSolidRightArrow aria-hidden="true" className="h-4 w-4 shrink-0" />
      </a>
    </div>
  );
}

export default function Index() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const introAnimations = useRef<Animation[]>([]);
  const introTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => {
    introAnimations.current.forEach(animation => animation.cancel());
    clearTimeout(introTimer.current);
  }, []);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    if (!isMobile || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll<HTMLElement>([
      ".home-about__copy", ".home-about__image", ".timeless-enter",
      ".what-we-do__intro", ".what-we-do__image",
      ".our-work__title", ".our-work__description", ".our-work__filters",
      ".project-gallery__card", ".why-choose__intro", ".why-choose__card",
      ".testimonials-section__intro", ".testimonials-section__card",
    ].map(selector => `.home-page ${selector}`).join(","));

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.mobileReveal = "visible";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "100px 0px" });

    targets.forEach(target => {
      target.dataset.mobileReveal = "pending";
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      targets.forEach(target => delete target.dataset.mobileReveal);
    };
  }, [isMobile]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const [phase, setPhase] = useState("hero");
  const [heroOpacity, setHeroOpacity] = useState(1);
  const [heroY, setHeroY] = useState(0);
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const [groupScale, setGroupScale] = useState(10);
  const [groupOpacity, setGroupOpacity] = useState(0);
  const [groupFadeUp, setGroupFadeUp] = useState(false);

  const animatingRef = useRef(false);
  const blockAnimation = useRef(false);
  const phaseRef = useRef("hero");

  const updatePhase = (p) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const resetToHero = useCallback(() => {
    introAnimations.current.forEach(animation => animation.cancel());
    clearTimeout(introTimer.current);
    animatingRef.current = false;
    blockAnimation.current = false;
    document.body.style.overflow = "hidden";

    window.scrollTo({ top: 0, behavior: "auto" });

    requestAnimationFrame(() => {
      setHeroOpacity(1);
      setHeroY(0);
      setGroupScale(10);
      setGroupOpacity(0);
      setOverlayOpacity(0);
      setGroupFadeUp(false);
      requestAnimationFrame(() => {
        updatePhase("hero");
      });
    });
  }, []);

  const runAnimation = useCallback(() => {
    if (animatingRef.current || blockAnimation.current) return;
    if (reduceMotion) {
      blockAnimation.current = true;
      updatePhase("done");
      document.body.style.overflow = "auto";
      return;
    }
    animatingRef.current = true;
    updatePhase("animating");

    // Let the browser animate composited layers without rerendering the page each frame.
    const animate = (selector: string, frames: Keyframe[], duration: number) => {
      const element = heroRef.current?.querySelector<HTMLElement>(selector);
      if (!element) return;
      const animation = element.animate(frames, {
        duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards",
      });
      introAnimations.current.push(animation);
      return animation;
    };
    animate(".home-hero__content", [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-24px)" }], 250);
    animate(".home-hero__background", [{ opacity: 1 }, { opacity: 0 }], 250);
    animate(".home-hero__overlay", [{ opacity: 0 }, { opacity: 0.92 }], 250);
    const logo = animate(".home-hero__logo", [
      { opacity: 0, transform: "scale(10)" },
      { opacity: 1, transform: "scale(4)", offset: 0.25 },
      { opacity: 1, transform: "scale(1)" },
    ], 1100);
    void logo?.finished.then(() => {
      blockAnimation.current = true;
      setGroupScale(1);
      setGroupFadeUp(true);
      updatePhase("revealing");
      introTimer.current = setTimeout(() => {
        updatePhase("done");
        animatingRef.current = false;
        document.body.style.overflow = "auto";
        introAnimations.current.forEach(animation => animation.cancel());
        introAnimations.current = [];
      }, 450);
    }).catch(() => { /* Reset or unmount cancelled the intro. */ });
  }, [reduceMotion]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousScrollbarGutter = document.documentElement.style.scrollbarGutter;
    if (isMobile) {
      document.body.style.overflow = "auto";
      document.documentElement.style.scrollbarGutter = "auto";
      return () => {
        document.body.style.overflow = previousOverflow;
        document.documentElement.style.scrollbarGutter = previousScrollbarGutter;
      };
    }
    document.documentElement.style.scrollbarGutter = "stable";

    let touchStartY = 0;
    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0].clientY;
    };
    const handleTouchEnd = (event: TouchEvent) => {
      if (touchStartY - event.changedTouches[0].clientY > 40 && phaseRef.current === "hero" && !animatingRef.current) {
        runAnimation();
      }
    };

    const handleWheel = (e) => {
      if (e.deltaY > 0 && phaseRef.current === "hero" && !animatingRef.current) {
        e.preventDefault();
        runAnimation();
      }

      if (e.deltaY < 0 && phaseRef.current === "done") {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        if (scrollTop <= 10) {
          e.preventDefault();
          resetToHero();
        }
      }
    };

    const handleKey = (e) => {
      if (
        ["ArrowDown", "PageDown", " "].includes(e.key) &&
        phaseRef.current === "hero" &&
        !animatingRef.current
      ) {
        e.preventDefault();
        runAnimation();
      }

      if (
        ["ArrowUp", "PageUp"].includes(e.key) &&
        phaseRef.current === "done"
      ) {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        if (scrollTop <= 200) {
          e.preventDefault();
          resetToHero();
        }
      }
    };

    if (phaseRef.current === "hero") {
      document.body.style.overflow = "hidden";
    }

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKey);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.scrollbarGutter = previousScrollbarGutter;
    };
  }, [runAnimation, resetToHero, isMobile]);

  {/* Design Timeless Spaces */ }

  const [designSlide, setDesignSlide] = useState(0);
  const [designImagesReady, setDesignImagesReady] = useState(false);

  const landscapeImages = ["/timeless/design1.jpg", "/timeless/design2.jpg", "/timeless/design3.jpg", "/timeless/design4.jpg"];
  const portraitImages = ["/timeless/portrait1.jpg", "/timeless/portrait2.jpg", "/timeless/portrait3.jpg", "/timeless/portrait4.jpg"];

  // Sabhi images preload karo — landscape + portrait dono
  useEffect(() => {
    let cancelled = false;
    const preload = () => {
      const images = [...landscapeImages, ...portraitImages].map((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        return img.decode().catch(() => undefined);
      });
      void Promise.all(images).then(() => {
        if (!cancelled) setDesignImagesReady(true);
      });
    };
    if (!("IntersectionObserver" in window)) {
      preload();
      return () => { cancelled = true; };
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      preload();
    }, { rootMargin: "600px 0px" });
    if (sectionRef2.current) observer.observe(sectionRef2.current);
    return () => { cancelled = true; observer.disconnect(); };
  }, []);

  {/* Our Work */ }
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filters = ["All Projects", "Residential Elevation", "Commercial", "Interior", "3D Visualization"];

  const projects = [
    { id: 1, src: "/optimized/work1.jpg", title: "Residential", desc: "Elegant interiors crafted for refined urban living.", category: "Residential", href: "/residential" },
    { id: 2, src: "/optimized/work2.jpg", title: "Interior", desc: "A modern living space balancing style and comfort.", category: "Interior", href: "/interior" },
    { id: 3, src: "/optimized/Residential2.jpg", title: "Residential Elevation", desc: "Contemporary corner residence with glass balconies and warm timber details.", category: "Elevation", href: "/elevation" },
    { id: 4, src: "/optimized/work4.jpg", title: "Interior", desc: "A thoughtfully designed dining area that blends warmth, sophistication, and functionality.", category: "Interior", href: "/interior" },
    { id: 5, src: "/optimized/work5.jpg", title: "Residential", desc: "Classic interiors with an elegant staircase and detailed finishes.", category: "Residential", href: "/residential" },
  ];

  const residentialElevationProjects = [
    { id: 6, src: "/optimized/Residential1.jpg", title: "Residential Elevation", desc: "Contemporary residence with timber screens and warm evening lighting.", category: "Elevation", href: "/elevation" },
    { id: 7, src: "/optimized/Residential2.jpg", title: "Residential Elevation", desc: "Corner residence with glass balconies and a landscaped entrance.", category: "Elevation", href: "/elevation" },
  ];

  const commercialProjects = [
    { id: 8, src: "/optimized/CommercialProject6.jpg", title: "Commercial", desc: "Executive office with marble walls and visitor seating.", category: "Commercial", href: "/commercial" },
    { id: 9, src: "/optimized/CommercialProject7.jpg", title: "Commercial", desc: "Reception with stone counters and warm timber finishes.", category: "Commercial", href: "/commercial" },
    { id: 10, src: "/optimized/CommercialProject8.jpg", title: "Commercial", desc: "Visitor lounge with comfortable seating and natural light.", category: "Commercial", href: "/commercial" },
    { id: 11, src: "/optimized/CommercialProject9.jpg", title: "Commercial", desc: "Shared office workspace with suspended lighting.", category: "Commercial", href: "/commercial" },
    { id: 12, src: "/optimized/CommercialProject10.jpg", title: "Commercial", desc: "Office reception and waiting area with stone and timber details.", category: "Commercial", href: "/commercial" },
  ];

  const interiorProjects = [
    { id: 13, src: "/optimized/work2.jpg", title: "Interior", desc: "Double-height living room with marble walls and natural light.", category: "Interior", href: "/interior" },
    { id: 14, src: "/optimized/work4.jpg", title: "Interior", desc: "Warm dining room with statement lighting and timber details.", category: "Interior", href: "/interior" },
    { id: 15, src: "/optimized/hero-bg.jpg", title: "Interior", desc: "Bedroom with marble, timber panels and soft neutral finishes.", category: "Interior", href: "/interior" },
    { id: 16, src: "/optimized/InteriorProject9.jpg", title: "Interior", desc: "Lounge seating framed by curved wall details and warm lighting.", category: "Interior", href: "/interior" },
    { id: 17, src: "/optimized/InteriorProject14.jpg", title: "Interior", desc: "Stairwell with a timber ceiling and suspended pendant lights.", category: "Interior", href: "/interior" },
  ];

  const visualizationProjects = [
    { id: 18, src: "/optimized/viz1.jpg", title: "3D Visualization", desc: "Classical residence with ornamental balconies and landscaped gardens.", category: "3D Visualization", href: "/visualization" },
    { id: 19, src: "/optimized/viz-bg1.jpg", title: "3D Visualization", desc: "Living room visualization with marble and timber finishes.", category: "3D Visualization", href: "/visualization" },
    { id: 20, src: "/optimized/viz3.jpg", title: "3D Visualization", desc: "Contemporary apartment building with illuminated facade details.", category: "3D Visualization", href: "/visualization" },
    { id: 21, src: "/optimized/viz4.jpg", title: "3D Visualization", desc: "Corner villa visualization with glass balconies and a landscaped entrance.", category: "3D Visualization", href: "/visualization" },
    { id: 22, src: "/optimized/viz2.jpg", title: "3D Visualization", desc: "White classical villa with ornate columns and a formal garden.", category: "3D Visualization", href: "/visualization" },
  ];

  const projectGroups = [activeFilter === "Interior" ? interiorProjects : [...projects.filter(project => activeFilter === "All Projects" || (activeFilter === "Residential Elevation"
    ? ["Residential", "Elevation"].includes(project.category)
    : project.category === activeFilter)),
    ...(activeFilter === "Residential Elevation" ? residentialElevationProjects : []),
    ...(activeFilter === "Commercial" ? commercialProjects : []),
    ...(activeFilter === "3D Visualization" ? visualizationProjects : []),
  ]];
  {/* Tesimonials */ }
  const testimonials = [
    {
      quote: "From the first meeting to final execution, everything was handled with clarity and professionalism. The design quality truly stands out.",
      name: "- Neha Kulkarni",
      role: "Residential Client",
      leftImage: "/quote.png",
      rightImage: "/quote1.png",
    },
    {
      quote: "The team brought our vision to life beautifully. Every detail was thoughtfully executed beyond our expectations.",
      name: "- Rahul Mehta",
      role: "Commercial Client",
      leftImage: "/quote.png",
      rightImage: "/quote1.png",
    },
    {
      quote: "They didn’t just deliver a project—they crafted an experience. The results were beyond what we imagined.",
      name: "- Ananya Verma",
      role: "Interior Client",
      leftImage: "/quote.png",
      rightImage: "/quote1.png",
    },
    {
      quote: "Super smooth process and amazing results! The team understood exactly what we needed.",
      name: "- Neha Reddy",
      role: "Interior Client",
      leftImage: "/quote.png",
      rightImage: "/quote1.png",
    },
  ];

  const [current, setCurrent] = useState(0);
  const testimonialDotCount = isMobile ? Math.min(3, testimonials.length) : testimonials.length;
  const testimonialDotStart = isMobile
    ? Math.min(Math.max(current - 1, 0), testimonials.length - testimonialDotCount)
    : 0;
  const testimonialDotIndices = Array.from({ length: testimonialDotCount }, (_, index) => testimonialDotStart + index);

  {/* Designing Timeless Spaces */ }
  const sectionRef2 = useRef<HTMLDivElement>(null);
  const designGridRef = useRef<HTMLDivElement>(null);
  const designTimerRef = useRef<number>();
  const [designPlayback, setDesignPlayback] = useState({ active: false });
  const designActive = designPlayback.active;
  const [visible2, setVisible2] = useState(false);

  useEffect(() => {
    let gridInView = false;
    let pageActive = true;
    const updatePlayback = () => {
      // Cancel immediately, including when browser timers have been throttled.
      window.clearInterval(designTimerRef.current);
      setDesignSlide(0);
      setDesignPlayback({ active: gridInView && pageActive && !document.hidden });
    };
    const onPageHide = () => {
      pageActive = false;
      updatePlayback();
    };
    const onPageShow = () => {
      pageActive = true;
      updatePlayback();
    };
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      if (inView !== gridInView) {
        gridInView = inView;
        updatePlayback();
      }
    }, { threshold: 0.1 });

    if (designGridRef.current) observer.observe(designGridRef.current);
    document.addEventListener("visibilitychange", updatePlayback);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      observer.disconnect();
      window.clearInterval(designTimerRef.current);
      document.removeEventListener("visibilitychange", updatePlayback);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  useEffect(() => {
    if (!designActive || !designImagesReady) return;
    designTimerRef.current = window.setInterval(() => {
      if (!document.hidden) setDesignSlide(slide => slide + 1);
    }, 6000);
    return () => window.clearInterval(designTimerRef.current);
  }, [designPlayback, designImagesReady]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible2(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "100px 0px" }
    );

    if (sectionRef2.current) {
      observer.observe(sectionRef2.current);
    }

    return () => observer.disconnect();
  }, []);

  {/* What we Do */ }
  const sectionRef3 = useRef<HTMLElement>(null);
  const [visible3, setVisible3] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible3(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "100px 0px" }
    );

    if (sectionRef3.current) {
      observer.observe(sectionRef3.current);
    }

    return () => observer.disconnect();
  }, []);

  {/* Why Choose Us */ }
  const sectionRef5 = useRef(null);
  const [visible5, setVisible5] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible5(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef5.current) {
      observer.observe(sectionRef5.current);
    }

    return () => {
      if (sectionRef5.current) {
        observer.unobserve(sectionRef5.current);
      }
    };
  }, []);

  {/* Testimonials */ }
  const sectionRef6 = useRef(null);
  const [visible6, setVisible6] = useState(false);
  const [testimonialsActive, setTestimonialsActive] = useState(false);

  useEffect(() => {
    if (isMobile && !testimonialsActive) return;
    const timer = window.setTimeout(() => {
      setCurrent((previous) => (previous + 1) % testimonials.length);
    }, isMobile ? 5000 : 4000);
    return () => window.clearTimeout(timer);
  }, [current, isMobile, testimonialsActive, testimonials.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setTestimonialsActive(entry.isIntersecting);
        if (entry.isIntersecting) {
          setVisible6(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef6.current) {
      observer.observe(sectionRef6.current);
    }

    return () => {
      if (sectionRef6.current) {
        observer.unobserve(sectionRef6.current);
      }
    };
  }, []);

  const [isReturning, setIsReturning] = useState(false); // ⭐ NEW

  useEffect(() => {
    if (isMobile) return;
    const handleScrollUp = (e) => {
      if (e.key === "PageUp" || e.key === "ArrowUp") {
        const about = document.getElementById("about");
        if (!about) return;

        if (about.getBoundingClientRect().top >= -50) {
          window.scrollTo({ top: 0, behavior: "auto" });

          // ⭐ NEW: trigger fadeUp
          setIsReturning(true);
          setHeroOpacity(0);
          setHeroY(50);

          // ⭐ animate after small delay
          setTimeout(() => {
            setHeroOpacity(1);
            setHeroY(0);
          }, 50);
        }
      }
    };

    window.addEventListener("keydown", handleScrollUp);
    return () => window.removeEventListener("keydown", handleScrollUp);
  }, [isMobile]);

  return (
    <div className="home-page bg-black text-white">

      <SiteNavigation collapsed={!isMobile && phase !== "hero"} />

      {/* ===== HERO SECTION ===== */}
      <section
        className="home-hero-section relative h-7"
      >

        {/* ===== HERO / ANIMATION SECTION ===== */}
        <div
          ref={heroRef}
          className="home-hero fixed inset-0 z-50 overflow-hidden"
          style={{
            background: "#0a0a0a",
            opacity: !isMobile && (phase === "done" || phase === "revealing") ? 0 : 1,
            pointerEvents: !isMobile && phase === "done" ? "none" : "auto",
            transition: reduceMotion ? "none" : "opacity 450ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Hero background image */}
          <div className="home-hero__background absolute inset-0">
            <img
              src="/optimized/hero-bg.jpg"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              alt="Bedroom interior with timber panels, marble walls, and floor-to-ceiling curtains"
              className="w-full h-full object-cover"
              style={{ opacity: `calc(${isMobile ? 1 : heroOpacity} * var(--hero-image-opacity, 0.6))` }}
            />
            <div
              className="home-hero__shade absolute inset-0 bg-black/40"
              style={{
                opacity: isMobile ? 1 : heroOpacity,
                transition: isReturning ? "all 0.8s ease" : "none",
              }}
            />
          </div>

          {/* Hero content */}
          <div
            className="home-hero__content absolute inset-0 flex items-center px-[123px] z-20"
            style={{
              opacity: isMobile ? 1 : heroOpacity,
              transform: isMobile ? "none" : `translateY(${heroY}px)`,
              transition: isReturning ? "all 0.8s ease" : "none",
            }}
          >
            <div className="home-hero__copy max-w-2xl text-white mt-20">
              <h1 className="home-hero__title text-[60px] font-bold font-inter leading-tight">
                Designing Spaces <br />That Define Tomorrow
              </h1>
              <p className="home-hero__description mt-6 text-[18px] font-inter max-w-lg">
                We create timeless architecture and functional interiors that
                balance beauty, purpose, and innovation.
              </p>
              <a href="/contact-us" className="home-hero__consultation mt-8 bg-black text-[#C9C9C9] text-[18px] font-inter font-bold px-6 py-3 inline-flex items-center gap-2">
                Get a Consultation
                <BiSolidRightArrow className="text-[15px]" />
              </a>
            </div>
          </div>

          {/* Black overlay */}
          <div
            className="home-hero__overlay absolute inset-0 z-25 pointer-events-none"
            style={{
              background: "black",
              opacity: isMobile ? 0 : overlayOpacity * 0.92,
              transition: "none",
            }}
          />

          {/* Logo + SHREENDA */}
          <div
            className="home-hero__logo absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
            style={{
              transform: groupFadeUp
                ? `scale(${groupScale}) translateY(-90px)`
                : `scale(${groupScale})`,
              opacity: isMobile || groupFadeUp ? 0 : groupOpacity,
              transition: groupFadeUp
                ? "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.7s ease"
                : "none",
              willChange: "transform, opacity",
            }}
          >
            <img
              src="/logo.png"
              className="h-[200px]"
              style={{ marginBottom: "24px" }}
            />
            <h1
              className="shrink-0 whitespace-nowrap text-center font-extrabold font-inter tracking-wide"
              style={{
                fontSize: "min(230px, 15vw)",
                lineHeight: 1,
                backgroundImage: "url('/optimized/hero-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              SHREENDA
            </h1>
          </div>
        </div>

      </section>

      {/* 🔥 ABOUT SECTION */}
      <section id="about" className={`home-about bg-black text-white pt-32 pb-20 px-[123px] scroll-mt-0 ${isMobile || phase === "revealing" || phase === "done" ? "home-about--visible" : ""}`}>
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className="home-about__copy mb-64">
            <h2 className="text-[60px] font-inter font-bold mb-8">
              About Us<span className="md:hidden"> Us</span>
            </h2>

            <p className="text-[22px] font-medium font-inter mb-6 max-w-md leading-[1.2]">
              A studio driven by design excellence and practical innovation.
            </p>

            <p className="text-[16px] text-[#B7B7B7] font-inter max-w-xl leading-[1.2]">
              We are an architecture and design firm specializing in residential,
              commercial, and interior spaces. Our approach blends creativity,
              technical expertise, and sustainable thinking to deliver meaningful
              environments that stand the test of time.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="home-about__image flex min-w-0 justify-end">
            <img
              src="/optimized/about-us.jpg"
              alt="Double-height living room designed by Shreenda Architects"
              loading="eager"
              decoding="async"
              width={471}
              height={676}
              onError={(event) => {
                if (event.currentTarget.getAttribute("src") !== "/about-us.jpg") {
                  event.currentTarget.src = "/about-us.jpg";
                }
              }}
              className="block w-full max-w-[471px] h-[676px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Design Timeless Spaces */}
      <section className={`timeless-section bg-black text-white px-[123px] py-20 ${visible2 ? "timeless-section--visible" : ""}`}>

        {/* 🔹 TOP TEXT */}
        <div ref={sectionRef2} className="timeless-section__intro flex justify-between mb-12">
          <h2 className="timeless-enter timeless-enter--title text-[60px] font-bold font-inter leading-tight">
            Designing <br className="md:hidden" />Timeless <br /> Spaces
          </h2>

          <p className="timeless-enter timeless-enter--copy text-[22px] font-medium font-inter max-w-xs text-white">
            Where functionality meets aesthetic to shape the <br className="hidden md:block" />future of architecture
          </p>
        </div>

        {/* 🔥 GRID CONTAINER */}
        <div className="timeless-enter timeless-enter--grid flex items-center justify-center bg-black">
          <div className="relative w-full overflow-hidden">

            {/* GRID IMAGE EFFECT */}
            <div
              ref={designGridRef}
              aria-hidden="true"
              data-reduced-motion={reduceMotion ? "true" : "false"}
              className="timeless-grid relative grid grid-cols-4 grid-rows-3 p-4"
            >
              {Array.from({ length: 12 }).map((_, i) => {
                const row = Math.floor(i / 4);
                const col = i % 4;
                const faceStyle = (slide: number) => {
                  const isLandscape = slide % 2 === 0;
                  const imageIndex = Math.floor(slide / 2) % landscapeImages.length;
                  const image = isLandscape ? landscapeImages[imageIndex] : portraitImages[imageIndex];
                  const isEmpty = !isLandscape && (col === 0 || col === 3);

                  return {
                    backgroundColor: "black",
                    backgroundImage: isEmpty ? "none" : `url(${image})`,
                    backgroundSize: isLandscape ? "400% 300%" : "200% 300%",
                    backgroundPosition: `${isLandscape ? (col / 3) * 100 : (col - 1) * 100}% ${(row / 2) * 100}%`,
                  };
                };

                return (
                  <div
                    key={i}
                    className="timeless-grid__tile"
                  >
                    <div
                      className="timeless-grid__card"
                      style={{
                        transform: reduceMotion ? "none" : `rotateY(${designSlide * 180}deg)`,
                        transitionDuration: reduceMotion || !designActive || designSlide === 0 ? "0ms" : undefined,
                        transitionDelay: reduceMotion || !designActive || designSlide === 0 ? "0ms" : `${col * 70 + row * 50}ms`,
                      }}
                    >
                      {/* Keep the outgoing image on the front and update only the hidden reverse face. */}
                      {Array.from({ length: 2 }, (_, face) => {
                        const faceSlide = designSlide - ((designSlide - face + 2) % 2);
                        return (
                          <div
                            key={face}
                            className="timeless-grid__face"
                            style={{
                              ...faceStyle(reduceMotion ? designSlide : faceSlide < 0 ? face : faceSlide),
                              transform: `rotateY(${face * 180}deg) translateZ(0.1px)`,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section
        ref={sectionRef3}
        aria-labelledby="what-we-do-title"
        className={`what-we-do bg-black text-white font-inter ${visible3 ? "what-we-do--visible" : ""}`}
      >
        <div className="what-we-do__grid">
          <div className="what-we-do__intro">
            <h2 id="what-we-do-title">What We Do</h2>
            <p>
              <span className="md:hidden">Designing homes that reflect personal lifestyles with a balance of comfort, functionality, and timeless aesthetics.</span>
              <span className="hidden md:inline">Complete architectural solutions from concept to completion.</span>
            </p>
            <a href="/services" className="what-we-do__button">
              View All Projects <BiSolidRightArrow aria-hidden="true" />
            </a>
          </div>
          {[
            { src: "/ResidentialProject7.png", alt: "Classical white residence with landscaped gardens", area: "residential" },
            { src: "/Commercial4.png", alt: "Contemporary office with a shared workspace", area: "commercial" },
            { src: "/do8.jpg", alt: "Warm living room with wood panelling and a marble feature wall", area: "interior" },
            { src: "/do4.jpg", alt: "Modern residence with timber screens and planted balconies", area: "elevation" },
            { src: "/do9.jpg", alt: "Commercial building with brick and white facade panels", area: "visualization" },
          ].map(({ src, alt, area }) => (
            <div key={area} className={`what-we-do__image what-we-do__image--${area}`}>
              <img src={src} alt={alt} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </section>
      {/* Our Work */}
      <section id="our-work" className="our-work bg-black text-white scroll-mt-28">

        <h2 className="our-work__title">
          Our Work
        </h2>

        <p className="our-work__description">
          Projects that reflect our commitment to quality and detail.
        </p>

        {/* Filter Buttons */}
        <div className="our-work__filters flex justify-start md:justify-center gap-2 md:gap-5 mb-6 md:mb-8 flex-wrap" role="group" aria-label="Filter projects">
          {filters.map((item, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={activeFilter === item}
              onClick={() => setActiveFilter(item)}
              className="our-work__filter"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Project grid keeps a consistent gap without overlapping offsets. */}
        <div className="space-y-8">
        {projectGroups.map((group, groupIndex) => (
        <div key={`${activeFilter}-${groupIndex}`} className={`project-gallery ${activeFilter !== "All Projects" || groupIndex > 0 ? "project-gallery--filtered" : ""} ${["Commercial", "Residential Elevation", "Interior", "3D Visualization"].includes(activeFilter) || groupIndex > 0 ? "project-gallery--uniform" : ""}`}>
          {group.map(project => (
            <div key={project.id} className={`project-gallery__card project-gallery__card--${project.id} relative group overflow-hidden`}>
              <img
                src={project.src}
                alt={project.desc}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <ProjectOverlay title={project.title} desc={project.desc} href={project.href} showDetails={activeFilter === "All Projects"} />
            </div>
          ))}
        </div>
        ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section ref={sectionRef5} className="why-choose bg-black text-white px-[30px]">

        {/* Heading */}
        <div className={`why-choose__intro pt-20 pb-10 px-[93px] ${visible5 ? "animate-fadeLeft" : "opacity-0"}`}>
          <h2 className="text-[60px] font-bold font-inter">Why Choose Us</h2>
          <p className="text-white text-[16px] font-inter font-medium mt-3">
            Where vision, quality, and precision <br className="hidden md:block" /> come together.
          </p>
        </div>

        {/* Image Grid with Hover Overlay */}
        <div className={`why-choose__gallery relative w-full ${visible5 ? "animate-fadeUp" : "opacity-0"}`} style={{ height: isMobile ? undefined : '664px' }}>

          {/* Single Background Image */}
          <img src="/Choose-bg.jpg" loading="lazy" decoding="async" alt="Contemporary living room" className="why-choose__background absolute inset-0 w-full h-full object-cover" />

          {/* 4 Columns on top of image */}
          <div className="why-choose__cards absolute inset-0 flex">

            {/* Column 1 */}
            <div className="why-choose__card why-choose__card--design relative group flex-1 cursor-pointer">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000b3)' }}
              />
              <div className="absolute bottom-0 left-0 p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                <h3 className="text-[23px] font-bold font-inter">Design Excellence</h3>
                <p className="text-[16px] text-white font-inter mt-1 max-w-[250px]">
                  Thoughtful, creative designs crafted with precision and detail.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="why-choose__divider w-[10px] bg-black" />

            {/* Column 2 */}
            <div className="why-choose__card why-choose__card--delivery relative group flex-1 cursor-pointer">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000b3)' }}
              />
              <div className="absolute bottom-0 left-0 p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                <h3 className="text-[23px] font-bold font-inter">On-Time Delivery</h3>
                <p className="text-[16px] text-white font-inter mt-1 max-w-[250px]">
                  Reliable planning and execution to meet every deadline.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="why-choose__divider w-[10px] bg-black" />

            {/* Column 3 */}
            <div className="why-choose__card why-choose__card--collaboration relative group flex-1 cursor-pointer">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000b3)' }}
              />
              <div className="absolute bottom-0 left-0 p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                <h3 className="text-[23px] font-bold font-inter">Client Collaboration</h3>
                <p className="text-[16px] text-white font-inter mt-1 max-w-[250px]">
                  A transparent, collaborative process built around your vision.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="why-choose__divider w-[10px] bg-black" />

            {/* Column 4 */}
            <div className="why-choose__card why-choose__card--sustainable relative group flex-1 cursor-pointer">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
                style={{ background: 'linear-gradient(to bottom, #66666600, #000000b3)' }}
              />
              <div className="absolute bottom-0 left-0 p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                <h3 className="text-[23px] font-bold font-inter">Sustainable Thinking</h3>
                <p className="text-[16px] text-white font-inter mt-1 max-w-[250px]">
                  Smart, eco-conscious solutions that respect the environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={sectionRef6} aria-label="Client testimonials" className="testimonials-section bg-black text-white py-24 px-[123px]">

        <style>{`
          @keyframes testimonialPop {
          from { opacity: 0; transform: scale(0.88); }
          to { opacity: 1; transform: scale(1); }
          }
          @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        {/* Heading */}
        <div className={`testimonials-section__intro text-center mb-16 ${visible6 ? "animate-slideInTogether" : "opacity-0"}`}>
          <h2 className="text-[60px] font-bold font-inter">Testimonials</h2>
          <p className="text-white text-[16px] font-medium font-inter mt-3">
            What our clients say about <br className="hidden md:block" /> working with us
          </p>
        </div>

        {/* Testimonial Card */}
        <div className={`testimonials-section__card relative flex items-center justify-center gap-6 min-h-[220px] ${visible6 ? "animate-fadeUp" : "opacity-0"}`}>

          {/* Left Image */}
          <div aria-hidden="true" className="testimonials-section__mark testimonials-section__mark--open w-[40px] h-[40px] rounded-full overflow-hidden flex-shrink-0 mb-40">
            <img
              src={testimonials[current].leftImage}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quote Text */}
          <div
            key={current}
            className="testimonials-section__copy max-w-[750px] text-center"
            style={{ animation: isMobile ? (reduceMotion ? 'none' : 'testimonialPop 0.7s ease forwards') : 'fadeSlide 0.7s ease forwards' }}
          >
            <p className="text-[28px] font-inter italic text-white/90 leading-snug">
              {testimonials[current].quote}
            </p>
            <p className="text-[20px] font-bold font-inter mt-6">
              {testimonials[current].name}
            </p>
            <p className="text-[14px] text-white/50 font-inter mt-1">
              {testimonials[current].role}
            </p>
          </div>

          {/* Right Image */}
          <div aria-hidden="true" className="testimonials-section__mark testimonials-section__mark--close w-[40px] h-[40px] rounded-full overflow-hidden flex-shrink-0">
            <img
              src={testimonials[current].rightImage}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Dots */}
        <div className="testimonials-section__dots flex justify-center gap-3 mt-16" role="group" aria-label="Choose a testimonial">
          {testimonialDotIndices.map((i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show testimonial from ${testimonials[i].name.replace(/^-\s*/, "")}`}
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
              className={`h-[10px] rounded-full transition-all duration-500 ${i === current ? "w-[28px] bg-white" : "w-[10px] bg-white/30"
                }`}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

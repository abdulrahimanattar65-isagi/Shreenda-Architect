import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const links = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Our Projects" },
  { href: "/contact-us", label: "Contact Us" },
];

export default function SiteNavigation({ collapsed = false }: { collapsed?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const compact = collapsed || scrolled;

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 48);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => setOpen(false), [compact, pathname]);

  const isCurrent = (href: string) => href === "/services"
    ? ["/services", "/our-projects", "/residential", "/commercial", "/interior", "/elevation", "/visualization"].includes(pathname)
    : pathname === href;

  return (
    <nav aria-label="Main navigation" className="site-navigation font-inter" data-compact={compact} data-scrolled={scrolled} data-home={pathname === "/"}>
      <a href="/" aria-label="Shreenda Architects home" className="site-navigation__brand">
        <img src="/logo.png" alt="Shreenda Architects" className="site-navigation__logo" />
      </a>

      <div className="site-navigation__actions">
        {!compact && <div className="site-navigation__links">
          {links.map(({ href, label }) => (
            <a key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined}>{label}</a>
          ))}
        </div>}

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} className="site-navigation__toggle" data-open={open}>
              <span className="site-navigation__line site-navigation__line--long" />
              <span className="site-navigation__line site-navigation__line--middle" />
              <span className="site-navigation__line site-navigation__line--short" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" sideOffset={16} collisionPadding={20} className="site-navigation__menu">
            <div className="site-navigation__menu-links">
              {links.map(({ href, label }, index) => (
                <a key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setOpen(false)}>
                  <span aria-hidden="true" className="site-navigation__number">0{index + 1}</span>
                  {label}
                </a>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </nav>
  );
}

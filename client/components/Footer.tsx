import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const linkClass = "transition-colors hover:text-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <footer className="site-footer bg-[#1B1B1B] px-5 pb-4 pt-16 font-inter text-white md:px-12 xl:px-[123px]">
      <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 xl:grid-cols-[164px_1fr_1.5fr_1.5fr] xl:gap-12">
        <a href="/" aria-label="Shreenda Architects home">
          <img src="/logo.png" alt="Shreenda Architects" className="h-[178px] w-[164px] object-contain" />
        </a>

        <nav aria-label="Footer quick links" className="flex flex-col items-start gap-5 text-base">
          <h4 className="font-semibold">Quick Links</h4>
          <a href="/" className={linkClass}>Home</a>
          <a href="/about-us" className={linkClass}>About Us</a>
          <a href="/our-projects" className={linkClass}>Our Projects</a>
          <a href="/contact-us" className={linkClass}>Contact Us</a>
        </nav>

        <div className="min-w-0 space-y-5 text-base">
          <h4 className="flex items-center gap-3 font-semibold">
            <MapPin size={20} aria-hidden="true" /> Address
          </h4>
          <address className="not-italic leading-relaxed">
            First Floor, Bhagyalakshmi Complex,<br />
            opposite Ramesh Bhavan, Keshwapur,<br />
            Hubballi, Karnataka 580023
          </address>
        </div>

        <div className="min-w-0 space-y-7 text-base">
          <div className="space-y-4">
            <h4 className="flex items-center gap-3 font-semibold">
              <Phone size={20} aria-hidden="true" /> Phone
            </h4>
            <div className="flex flex-col items-start gap-2">
              <a href="tel:+918431356700" className={linkClass}>+91 84313 56700</a>
              <a href="tel:+918277194745" className={linkClass}>+91 82771 94745</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="flex items-center gap-3 font-semibold">
              <Mail size={20} aria-hidden="true" /> Email
            </h4>
            <a href="mailto:shreendaarchitects@gmail.com" className={`${linkClass} break-words`}>
              shreendaarchitects@gmail.com
            </a>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Connect With Us</h4>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/shreendaarchitects/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={linkClass}>
                <FaInstagram size={30} />
              </a>
              <a href="https://www.facebook.com/shreendaarchitects/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={linkClass}>
                <FaFacebook size={30} />
              </a>
              <a href="https://wa.me/918431356700" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={linkClass}>
                <FaWhatsapp size={30} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-[#9A9A9A] pt-4 text-center text-xs text-[#DADADA]">
        <p>&copy; 2026 Shreenda. All Rights Reserved. Powered by <a href="https://spitel.com" className={linkClass}>Spitel Pvt Ltd</a></p>
      </div>
    </footer>
  );
}

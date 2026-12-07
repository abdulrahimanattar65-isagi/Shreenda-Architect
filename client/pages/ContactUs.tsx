
import SiteNavigation from "@/components/SiteNavigation";
import { useSectionReveal } from "@/hooks/use-section-reveal";
import { BsTelephone } from "react-icons/bs";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { contactSchema } from "@shared/contact";
import { GoLocation } from "react-icons/go";
import Footer from "@/components/Footer";

export default function ContactUs() {

  const [sectionRef1, visible1] = useSectionReveal();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

    if (status !== "sending") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  // Send inquiry directly to your Gmail using FormSubmit
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (status === "sending") return;

    const parsed = contactSchema.safeParse(formData);

    if (!parsed.success) {
      setStatus("error");
      setStatusMessage(parsed.error.issues[0].message);
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/abdulrahimanattar65@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            firstName: parsed.data.firstName,
            lastName: parsed.data.lastName,
            email: parsed.data.email,
            phone: parsed.data.phone,
            message: parsed.data.message,
            _subject: "New Website Inquiry - Shreenda Architects",
            _template: "table",
            _captcha: "true"
          }),
          signal: AbortSignal.timeout(30000)
        }
      );

      const result = await res.json();

      if (res.ok && result.success) {
        setStatus("sent");
        setStatusMessage(
          "Thank you! Your inquiry has been sent successfully."
        );

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: ""
        });
      } else {
        setStatus("error");
        setStatusMessage(
          result.message ||
          "We couldn't send your message. Please try again."
        );
      }

    } catch {
      setStatus("error");
      setStatusMessage(
        "Something went wrong. Please try again or contact us directly."
      );
    }
  };

  return (
    <div className="content-page bg-black">

      <section className="bg-black text-white">

        {/* TOP BANNER IMAGE WITH NAVBAR */}
        <div className="page-banner relative w-full h-[369px]">

          <img
            loading="eager"
            fetchPriority="high"
            decoding="async"
            src="/optimized/contact-bg1.jpg"
            alt="Contact Shreenda Architects"
            className="page-banner__image w-full h-full object-cover opacity-60"
          />

          <div
            className="page-banner__shade absolute inset-0 bg-black/40"
            aria-hidden="true"
          />

          <div
            className="page-banner__fade absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(to bottom, transparent 50%, #000000)"
            }}
          />

          <SiteNavigation />

          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="page-banner__title text-[40px] font-inter font-bold text-white tracking-wide mt-10 animate-slideInTogether">
              Contact Us
            </h1>
          </div>

        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section
        ref={sectionRef1}
        className="bg-black pt-16 pb-28 px-[var(--page-gutter)] font-['Inter',sans-serif]"
      >

        <div className="contact-layout grid grid-cols-2 gap-20 items-start">

          {/* LEFT SIDE */}
          <div
            className={`ml-16 ${
              visible1 ? "animate-fadeLeft" : "opacity-0"
            }`}
          >

            <h2 className="text-white font-bold font-inter text-[60px] leading-tight mb-3">
              Get in Touch
            </h2>

            <p className="text-white text-[22px] font-medium font-inter mb-10">
              Connect with Us for Your<br />
              Next Project
            </p>

            {/* PHONE */}
            <div className="flex items-start gap-6 mb-8">

              <BsTelephone
                className="text-white mt-1 shrink-0"
                size={24}
              />

              <div>
                <p className="text-white/80 font-semibold font-inter text-[18px] mb-1">
                  Phone
                </p>

                <div className="flex flex-col gap-2 text-[#B7B7B7] text-[16px] font-inter">
                  <a href="tel:+918431356700" className="hover:text-white">
                    +91 84313 56700
                  </a>

                  <a href="tel:+918277194745" className="hover:text-white">
                    +91 82771 94745
                  </a>
                </div>
              </div>

            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-6 mb-8">

              <HiOutlineEnvelope
                className="text-white mt-1 shrink-0"
                size={24}
              />

              <div>
                <p className="text-white/80 font-semibold font-inter text-[18px] mb-1">
                  Email
                </p>

                <a
                  href="mailto:shreendaarchitects@gmail.com"
                  className="text-[#B7B7B7] text-[16px] font-inter break-words hover:text-white"
                >
                  shreendaarchitects@gmail.com
                </a>
              </div>

            </div>

            {/* OFFICE ADDRESS */}
            <div className="flex items-start gap-6">

              <GoLocation
                className="text-white mt-1 shrink-0"
                size={24}
              />

              <div>
                <p className="text-white/80 font-semibold font-inter text-[18px] mb-1">
                  Office Address
                </p>

                <p className="text-[#B7B7B7] text-[16px] font-inter leading-relaxed">
                  First floor, bhagyalakshmi complex,<br />
                  opposite Ramesh bhavan, Keshwapur,<br />
                  Hubballi, Karnataka 580023
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE: INQUIRY FORM */}
          <form
            onSubmit={handleSubmit}
            className={`border border-[#5C5C5C] rounded-xl p-8 mr-16 ${
              visible1 ? "animate-fadeRight" : "opacity-0"
            }`}
          >

            <h3 className="text-[#B7B7B7] font-semibold font-inter text-[24px] mb-6">
              Send us a message
            </h3>

            {/* FIRST NAME + LAST NAME */}
            <div className="grid grid-cols-2 gap-5 mb-4">

              <div>
                <label className="text-[#868686] text-[16px] font-inter mb-1 block">
                  First Name
                </label>

                <input
                  type="text"
                  name="firstName"
                  required
                  maxLength={80}
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter Your First Name"
                  className="w-full bg-[#1E1E1E] border border-black/20 rounded-[8px] px-3 py-2.5 text-white text-[16px] font-inter placeholder-[#5C5C5C] outline-none focus:border-[#555] transition-colors"
                />
              </div>

              <div>
                <label className="text-[#868686] text-[16px] font-inter mb-1 block">
                  Last Name
                </label>

                <input
                  type="text"
                  name="lastName"
                  maxLength={80}
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter Your Last Name"
                  className="w-full bg-[#1E1E1E] border border-black/20 rounded-[8px] px-3 py-2.5 text-white text-[16px] font-inter placeholder-[#5C5C5C] outline-none focus:border-[#555] transition-colors"
                />
              </div>

            </div>

            {/* EMAIL + PHONE */}
            <div className="grid grid-cols-2 gap-3 mb-4">

              <div>
                <label className="text-[#868686] text-[16px] font-inter mb-1 block">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Your Email"
                  className="w-full bg-[#1E1E1E] border border-black/20 rounded-[8px] px-3 py-2.5 text-white text-[16px] font-inter placeholder-[#5C5C5C] outline-none focus:border-[#555] transition-colors"
                />
              </div>

              <div>
                <label className="text-[#868686] text-[16px] font-inter mb-1 block">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  required
                  maxLength={24}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter Your Phone Number"
                  className="w-full bg-[#1E1E1E] border border-black/20 rounded-[8px] px-3 py-2.5 text-white text-[16px] font-inter placeholder-[#5C5C5C] outline-none focus:border-[#555] transition-colors"
                />
              </div>

            </div>

            {/* MESSAGE */}
            <div className="mb-6">

              <label className="text-[#868686] text-[16px] font-inter mb-1 block">
                Message
              </label>

              <textarea
                name="message"
                required
                maxLength={4000}
                value={formData.message}
                onChange={handleChange}
                placeholder="Please provide details about your requirements..."
                rows={5}
                className="w-full bg-[#1E1E1E] border border-black/20 rounded-[8px] px-3 py-2.5 text-white text-[16px] font-inter placeholder-[#5C5C5C] outline-none focus:border-[#555] transition-colors resize-none"
              />

            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-[#D9D9D9] text-black text-[16px] font-medium font-inter px-7 py-3 rounded-[8px] hover:bg-gray-200 transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "sending"
                ? "Sending..."
                : status === "sent"
                ? "Message Sent"
                : "Send Message"}
            </button>

            {/* SUCCESS / ERROR MESSAGE */}
            {statusMessage && (
              <p
                role={status === "error" ? "alert" : "status"}
                className={`mt-4 text-sm leading-relaxed ${
                  status === "sent"
                    ? "text-green-300"
                    : status === "error"
                    ? "text-red-300"
                    : "text-white/80"
                }`}
              >
                {statusMessage}
              </p>
            )}

          </form>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

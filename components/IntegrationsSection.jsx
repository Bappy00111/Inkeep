"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import "aos/dist/aos.css";

const items = [
  { title: "Chat Assistants", src: "https://inkeep.com/_next/image?url=%2Fimages%2Fdeploy-anywhere%2Fchat_ui.png&w=640&q=75", alt: "Chat UI bubbles" },
  { title: "Work Apps", src: "https://inkeep.com/_next/image?url=%2Fimages%2Fdeploy-anywhere%2Fchat_apps.png&w=640&q=75", alt: "Chat apps logos" },
  { title: "Support Platforms", src: "https://inkeep.com/_next/image?url=%2Fimages%2Fdeploy-anywhere%2Fsupport_integrations.png&w=640&q=75", alt: "Support platform logos" },
  { title: "Workflows", src: "https://inkeep.com/_next/image?url=%2Fimages%2Fdeploy-anywhere%2Fworkflows.png&w=640&q=75", alt: "Workflow diagram" },
  { title: "API", src: "https://inkeep.com/_next/image?url=%2Fimages%2Fdeploy-anywhere%2Fapi_and_mcp.png&w=640&q=75", alt: "API and MCP cloud diagram" },
];

const IntegrationsSection = () => {
  // AOS init (SSR-safe)
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        offset: 40,
        once: true, // বারবার চালাতে চাইলে false করুন
      });
    });
  }, []);

  // Responsive columns -> 1 / 2 / 3 / 5 (xs / sm / md / lg+)
  const [cols, setCols] = useState(1);
  useEffect(() => {
    const computeCols = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) return 5; // lg
      if (window.matchMedia("(min-width: 768px)").matches) return 3;  // md
      if (window.matchMedia("(min-width: 640px)").matches) return 2;  // sm
      return 1; // xs
    };
    const update = () => setCols(computeCols());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // delay per card: প্রতি রোতে বাম→ডানে (row-reset)
  const base = 80;   // ms
  const step = 120;  // ms
  const delays = useMemo(
    () => items.map((_, i) => base + (i % cols) * step),
    [cols]
  );

  return (
    <section className="w-full min-h-screen px-4 sm:px-11 py-20 md:py-24 lg:py-28 flex items-center bg-gray-50">
      <div className="max-w-[1440px] mx-auto w-full flex flex-col items-center">
        {/* Header */}
        <div className="flex flex-col gap-5 text-center items-center mb-16 md:mb-20 lg:mb-24">
          <span
            className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-center"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
            data-aos-delay="0"
          >
            Integrations
          </span>

          <div
            className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-center"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h2>Deploy anywhere</h2>
          </div>
        </div>

        {/* Grid (left→right stagger per row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10 lg:gap-12 place-items-center">
          {items.map(({ title, src, alt }, i) => (
            // Wrapper: fade-right + offset + easing + stagger delay
            <div
              key={title}
              data-aos="fade-right"
              data-aos-offset="300"
              data-aos-easing="ease-in-sine"
              data-aos-delay={delays[i]}
              className="w-full flex items-center justify-center"
            >
              {/* Actual card (no inner data-aos to avoid double animation) */}
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 md:mb-5">
                  <div className="relative w-[150px] sm:w-[160px] md:w-[180px] lg:w-[200px] aspect-[10/7]">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      className="object-contain"
                      sizes="(min-width: 1024px) 200px, (min-width: 768px) 180px, (min-width: 640px) 160px, 150px"
                      loading="lazy"
                    />
                  </div>
                </div>
                <h3 className="text-primary-text font-neue-haas text-[22px] md:text-[24px] lg:text-[26px] font-normal leading-[110%] tracking-[-0.2px]">
                  {title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p
          className="mt-24 text-center text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] max-w-4xl"
          data-aos="fade-up"
          data-aos-delay={base + (cols - 1) * step}
        >
          Agents work in real time or async.
        </p>
      </div>
    </section>
  );
};

export default IntegrationsSection;

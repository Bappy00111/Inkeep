"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import "aos/dist/aos.css";

// tiny atoms
const Badge = () => (
  <Link
    className="inline-block"
    target="_blank"
    rel="noopener noreferrer"
    href="/blog/inkeep-funding-announcement"
  >
    <div className="inline-flex items-center gap-2.5 py-1 pr-5 pl-1 bg-white/70 rounded-[60px]">
      <div>
        <Image
          alt="Inkeep logo"
          src="https://inkeep.com/images/logos/inkeep-logo-blue.svg"
          width={24}
          height={24}
          className="rounded-full"
        />
      </div>
      <span className="text-primary-text text-xs sm:text-base md:text-xl font-light font-noto-serif leading-[125%] tracking-[-0.4px]">
        $13M so every team can create AI Agents they trust →
      </span>
    </div>
  </Link>
);

const TrustedBy = () => {
  const logos = [
    { alt: "Anthropic", href: "https://docs.claude.com/en/home", src: "https://inkeep.com/images/trusted-logos/anthropic.svg", w: 105, h: 28 },
    { alt: "Midjourney", href: "https://docs.midjourney.com/hc/en-us", src: "https://inkeep.com/_next/image?url=%2Fimages%2Ftrusted-logos%2Fmidjourney.png&w=256&q=75", w: 123, h: 28 },
    { alt: "Clay", href: "https://www.clay.com/", src: "https://inkeep.com/_next/image?url=%2Fimages%2Ftrusted-logos%2Fclay.png&w=256&q=75", w: 70, h: 28 },
    { alt: "Pinecone", href: "https://docs.pinecone.io/guides/get-started/overview", src: "https://inkeep.com/images/trusted-logos/pinecone.svg", w: 105, h: 28 },
    { alt: "PostHog", href: "https://posthog.com/questions", src: "https://inkeep.com/images/trusted-logos/posthog.svg", w: 105, h: 28 },
    { alt: "Solana", href: "https://solana.com/docs", src: "https://inkeep.com/images/trusted-logos/solana.svg", w: 105, h: 28 },
    { alt: "Render", href: "https://render.com/docs", src: "https://inkeep.com/images/trusted-logos/render.svg", w: 88, h: 28 },
    { alt: "Postman", href: "https://www.postman.com/", src: "https://inkeep.com/images/trusted-logos/postman.svg", w: 105, h: 28 },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      <div className="flex justify-start items-center">
        <div className="w-full flex flex-col gap-6 max-w-[560px] md:max-w-[720px] lg:max-w-[780px] xl:max-w-[820px]">
          <p className="text-primary text-left text-sm font-normal leading-[115%] tracking-[-0.56px] font-jet-brains uppercase">
            <span className="inline-block overflow-hidden whitespace-nowrap">Trusted by leading teams</span>
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-x-6 sm:gap-x-6 md:gap-x-4 lg:gap-x-2 xl:gap-x-1 2xl:gap-x-1 gap-y-8 lg:gap-y-6 items-center justify-items-start">
            {logos.map((logo) => (
              <a
                key={logo.alt}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
                href={logo.href}
              >
                <Image
                  alt={logo.alt}
                  src={logo.src}
                  width={logo.w}
                  height={logo.h}
                  className="logo-grayscale cursor-pointer"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const CTAButtons = () => (
  <div className="flex items-center gap-6 overflow-visible">
    <div className="overflow-visible">
      <Link
        className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none cursor-pointer rounded-full h-auto px-0 text-primary-text text-base sm:text-xl font-normal leading-[115%] tracking-[-0.8px] relative bg-transparent border-none hover:text-primary underline-offset-4 hover:underline"
        href="/get-started"
      >
        <div className="z-0 pointer-events-none absolute top-[-1px] left-[-1.5px] size-2 bg-purple-light rounded-xs" />
        <span className="relative z-[1] whitespace-nowrap font-jet-brains">Start building</span>
      </Link>
    </div>

    <div className="overflow-visible">
      <Link
        className="flex items-center gap-2 transition-all bg-[#3784ff] duration-200 ease-in-out outline-none cursor-pointer rounded-full h-10 px-4 text-white text-xs sm:text-base font-medium leading-[115%] tracking-[-0.96px] uppercase bg-primary hover:bg-primary-dark hover:shadow-lg hover:-translate-y-0.5 pr-3 ml-2"
        href="/demo"
      >
        <span className="relative z-[1] whitespace-nowrap font-jet-brains">Get a demo</span>
        <div className="ml-auto w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
          <Image alt="Arrow" src="https://inkeep.com/icons/arrow-black.svg" width={16} height={16} className="text-primary-text" />
        </div>
      </Link>
    </div>
  </div>
);

const Hero = () => {
  // ---- AOS init (SSR-safe) ----
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 1000,
        easing: "ease-out-cubic",
        offset: 40,
        once: true,
      });
    });
  }, []);
  // -----------------------------

  return (
    <section className="relative px-4 sm:px-11 pt-[240px]">
      {/* background image (absolute) */}
      <div className="absolute top-16 right-0 z-0">
        <Image
          alt="Hero Image"
          src="https://inkeep.com/_next/image?url=%2Fimages%2Fhome%2Fhome-hero-background.png&w=1200&q=75"
          width={800}
          height={705}
          className="xl:w-[800px] object-cover w-full h-auto"
          priority
        />
      </div>

      <div className="relative max-w-[1440px] mx-auto">
        <div className="relative flex items-start justify-between gap-12">
          {/* LEFT SIDE (AOS applied) */}
          <div
            className="w-full lg:w-2/3 flex flex-col gap-12 justify-center items-start relative z-10"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            {/* Staggered inner elements */}
            <div data-aos="fade-up" data-aos-delay="0">
              <Badge />
            </div>

            <div className="flex flex-col gap-6 lg:gap-7">
              <h1
                className="text-primary-text text-5xl lg:text-[80px] font-normal lg:leading-[109%] lg:tracking-[-1.6px]"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <span className="block">
                  AI Agents that{" "}
                  <span className="whitespace-nowrap">
                    get real{" "}
                    <span className="relative inline-block">
                      <span className="relative z-10">work done</span>
                      <span className="absolute -bottom-[4px] left-0 right-0 w-full">
                        <Image
                          alt=""
                          src="https://inkeep.com/_next/image?url=%2Ficons%2Fline-curve-blue.png&w=640&q=75"
                          width={640}
                          height={49}
                          className="w-full h-auto origin-bottom scale-y-[1.35]"
                        />
                      </span>
                    </span>
                    .
                  </span>
                </span>
              </h1>

              <p
                className="text-primary-text font-noto-serif text-2xl font-light leading-[125%] tracking-[-0.4px] max-w-3xl"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <span className="inline lg:block text-2xl mt-2">
                  Ship Agent-powered assistants and automations
                </span>
                <span className="inline lg:block text-2xl mt-2">
                  {" "}
                  that help your customers and 10x your teams.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* bottom row (AOS applied) */}
        <div
          className="w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-[120px] mt-[120px]"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <TrustedBy />

          <div className="w-full sm:min-w-[300px] lg:min-w-[380px] flex flex-col gap-5 justify-center">
            <div className="w-full text-left sm:text-right pr-2 lg:pr-2">
              <p
                className="flex justify-start sm:justify-end text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px]"
                data-aos="fade-up"
                data-aos-delay="250"
              >
                <span className="sm:whitespace-nowrap">
                  Create AI Agents,
                  <span className="relative inline-block mx-1">
                    <span>with or without code</span>
                    <span className="absolute -bottom-1 left-0 right-0 w-full">
                      {/* underline squiggle svg */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 160 8"
                        fill="none"
                        preserveAspectRatio="none"
                        className="w-full h-[8px]"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path
                          d="M2 5 C 38 4.85, 74 5.35, 110 5.1 C 132 4.95, 146 4.9, 158 4.95 L 158 6.9 C 146 7.0, 132 7.05, 110 6.95 C 74 7.1, 38 6.7, 2 6.6 Z"
                          fill="#3784FF"
                        />
                      </svg>
                    </span>
                  </span>
                  .
                </span>
              </p>
            </div>

            <div
              className="w-full flex justify-start sm:justify-end pr-2 lg:pr-2"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="flex flex-col gap-5 text-left items-start">
                <CTAButtons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "aos/dist/aos.css";

import imgOne from "../public/image/one.png";
import imgTwo from "../public/image/two.png";
import imgThree from "../public/image/three.png";
import imgFour from "../public/image/four.png";

import logo from "../public/image/logo_one.png";
import logo_two from "../public/image/logo_two.png";
import logo_three from "../public/image/logo_three.png";
import logo_four from "../public/image/logo_four.webp";

const CASE_CARD_W = 342; // px
const CASE_CARD_H = 454; // px
const GAP_PX = 48; // gap-12

const items = [
  {
    id: "01",
    company: "PostHog",
    href: "/case-studies/posthog",
    thumb: imgOne,
    logo: logo,
    blurb:
      "How PostHog used Inkeep to instantly resolve 1/3 of all community questions (in a developer-friendly way)",
  },
  {
    id: "02",
    company: "Solana Foundation",
    href: "/case-studies/solana",
    thumb: imgTwo,
    logo: logo_two,
    blurb:
      "How Solana uses Inkeep to scale developer support without expanding their team",
  },
  {
    id: "03",
    company: "Fingerprint",
    href: "/case-studies/fingerprint",
    thumb: imgThree,
    logo: logo_three,
    blurb:
      "How Fingerprint reduced support tickets 48% while increasing user activation 18% with Inkeep",
  },
  {
    id: "04",
    company: "Payabli",
    href: "/case-studies/payabli",
    thumb: imgFour,
    logo: logo_four,
    blurb:
      "How Payabli unified their developer experience with AI-powered documentation",
  },
  {
    id: "05",
    company: "Fingerprint",
    href: "/case-studies/fingerprint",
    thumb: imgThree,
    logo: logo_three,
    blurb:
      "How Fingerprint reduced support tickets 48% while increasing user activation 18% with Inkeep",
  },
  {
    id: "06",
    company: "Payabli",
    href: "/case-studies/payabli",
    thumb: imgFour,
    logo: logo_four,
    blurb:
      "How Payabli unified their developer experience with AI-powered documentation",
  },
];

const CaseCard = ({ item }) => (
  <Link
    href={item.href}
    className="block flex-[0_0_auto]"
    aria-label={`${item.company} case study`}
  >
    <div
      className="flex flex-col items-start gap-5 py-5 select-none border-y-[0.5px] border-black/20"
      style={{ width: CASE_CARD_W, height: CASE_CARD_H }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-accent flex-shrink-0">
        <Image
          src={item.thumb}
          alt={item.company}
          fill
          sizes="(max-width: 768px) 100vw, 342px"
          className="object-cover"
          priority={false}
        />
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-5 w-full flex-1">
        <div className="flex flex-row items-center justify-between gap-2">
          <div className="flex flex-col items-start gap-2.5">
            <span className="text-[#3784FF] font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase">
              {`CASE ${item.id}`}
            </span>
            <h3 className="text-primary-text font-neue-haas text-3xl font-normal leading-[100%] tracking-[-0.56px]">
              {item.company}
            </h3>
          </div>

          <span className="flex items-start gap-1 hover:gap-2 transition-all duration-200">
            <span className="text-primary-text text-right font-jet-brains text-[15px] font-normal leading-[95%] tracking-[-0.375px] uppercase">
              SHOW
              <br />
              MORE
            </span>
            <Image
              src="https://inkeep.com/icons/arrow-black-up.svg"
              alt="Arrow"
              width={12}
              height={12}
              className="mt-[-2px]"
            />
          </span>
        </div>

        <Image
          src={item.logo}
          alt={`${item.company} logo`}
          width={35}
          height={35}
          className="mt-[-2px]"
        />

        <p className="text-primary-text font-noto-serif text-base font-normal leading-[125%] tracking-[-0.32px] flex-1">
          {item.blurb}
        </p>
      </div>
    </div>
  </Link>
);

const CaseStudiesSection = () => {
  // ---- AOS init (SSR-safe) ----
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 700, // global default (elements below override to 3000ms)
        easing: "ease-out-cubic",
        offset: 40,
        once: true,
      });
    });
  }, []);
  // -----------------------------

  const [index, setIndex] = useState(0);

  const maxIndex = useMemo(() => Math.max(0, items.length - 1), []);
  const canPrev = index > 0;
  const canNext = index < maxIndex;

  const translateX = -(index * (CASE_CARD_W + GAP_PX));

  const handlePrev = () => {
    if (canPrev) setIndex((i) => i - 1);
  };
  const handleNext = () => {
    if (canNext) setIndex((i) => i + 1);
  };

  // stagger delays for cards (left→right across the row of the carousel)
  const base = 80;
  const step = 120;

  return (
    <section className="w-full px-4 sm:px-11 py-10 overflow-hidden bg-gray-50">
      <div className="relative max-w-[1440px] mx-auto">
        {/* Heading */}
        <div className="flex flex-col gap-5 text-left items-start mb-10 sm:mb-0">
          <span
            className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-left"
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="0"
          >
            CASE STUDIES
          </span>

          <div
            className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]"
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="120"
          >
            <h2>
              <span className="block">How leading teams use Inkeep</span>
              <span className="block">to scale with AI</span>
            </h2>
          </div>
        </div>

        {/* Controls */}
        <div
          className="flex justify-end mb-12"
          data-aos="fade-up"
          data-aos-duration="3000"
          data-aos-delay="200"
        >
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              disabled={!canPrev}
              aria-label="Previous slide"
              className={`rounded-full transition-all duration-200 ${
                canPrev
                  ? "hover:bg-primary-text hover:border-primary-text group cursor-pointer"
                  : "opacity-30 cursor-not-allowed"
              }`}
            >
              <Image
                src="https://inkeep.com/icons/arrow-circle.svg"
                alt="Previous"
                width={68}
                height={68}
                className="w-12 h-12 lg:w-[68px] lg:h-[68px] group-hover:invert transition-all duration-200"
              />
            </button>

            <button
              onClick={handleNext}
              aria-label="Next slide"
              className="rounded-full transition-all duration-200 hover:bg-primary-text hover:border-primary-text group cursor-pointer"
            >
              <Image
                src="https://inkeep.com/icons/arrow-circle.svg"
                alt="Next"
                width={68}
                height={68}
                className="w-12 h-12 lg:w-[68px] lg:h-[68px] rotate-180 group-hover:invert transition-all duration-200"
              />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div
            className="flex gap-12 will-change-transform transition-transform duration-300"
            style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
            // পুরো ক্যারোসেল রোতে একটি ফেড-আপ (দীর্ঘ) দিতে চাইলে:
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="240"
          >
            {items.map((item, i) => (
              // প্রতিটি কার্ডের চারপাশে তোমার চাওয়া fade-up + duration=3000 + stagger
              <div
                key={item.company + i}
                data-aos="fade-up"
                data-aos-duration="3000"
                data-aos-delay={base + i * step}
                className="flex-[0_0_auto]"
              >
                <CaseCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Right fade gradient */}
        <div
          className="hidden sm:block absolute right-0 bottom-0 h-[454px] pointer-events-none"
          data-aos="fade-up"
          data-aos-duration="3000"
          data-aos-delay={base + items.length * step}
        >
          <Image
            src="https://inkeep.com/_next/image?url=%2Fimages%2Fgradients%2Fcarousel-fade-gradient.png&w=384&q=75"
            alt="Case Study"
            width={192}
            height={274}
            priority={false}
          />
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;

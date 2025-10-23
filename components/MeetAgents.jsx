"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import "aos/dist/aos.css";
import img from "../public/image/Screenshot_2.png";

const AgentPill = ({ href = "#", icon, label, active = false }) => (
  <Link
    href={href}
    className={[
      "flex items-center gap-2 transition-all duration-200 ease-in-out outline-none rounded-full h-12 px-4 uppercase",
      "text-primary-text text-sm sm:text-base font-medium leading-[115%] tracking-[-0.64px]",
      "bg-surface-alt border border-primary-text hover:bg-primary-lighter hover:border-primary hover:text-primary-dark",
      active ? "text-primary" : "bg-transparent text-muted hover:text-primary-text",
    ].join(" ")}
  >
    <span className="relative z-[1] whitespace-nowrap font-jet-brains">
      <span className="flex items-center gap-2">
        <Image alt={`${label} icon`} src={icon} width={18} height={18} />
        {label}
      </span>
    </span>
  </Link>
);

const GradientPill = ({ icon, label, onClick }) => (
  <div className="relative inline-block h-12 p-[1px] rounded-[37px] bg-gradient-to-b from-[#8E80D1] to-[#9B8FDB] hover:from-[#8476C5] hover:to-[#8E80D1] transition-all duration-200">
    <button
      type="button"
      onClick={onClick}
      className="h-full px-5 rounded-[36px] flex items-center transition-all duration-200 cursor-pointer bg-background hover:bg-gradient-to-br hover:from-[#F9F4FB] hover:to-[#F0E7F8]"
    >
      <span className="flex items-center gap-2 font-jet-brains text-[#8E80D1] text-base font-medium leading-[115%] tracking-[-0.96px]">
        <Image alt={`${label} icon`} src={icon} width={18} height={18} />
        {label}
      </span>
    </button>
  </div>
);

const MeetAgents = () => {
  const [devMode, setDevMode] = React.useState(false);
  const toggleDev = () => setDevMode((v) => !v);

  // ==== AOS init (SSR-safe) ====
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        offset: 40,
        once: true, // একবারই চলবে; বারবার চাইলে false করো
      });
    });
  }, []);
  // =============================

  return (
    <section className="bg-gray-50">
      <div className="w-full px-4 sm:px-11 py-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-[45px]">
            {/* Left column: title + pills */}
            <div
              className="flex flex-col items-start justify-between"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="relative" data-aos="fade-up" data-aos-delay="0">
                <div className="flex flex-col gap-5 text-left items-start">
                  <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]">
                    <h2>
                      <span className="block">Meet your</span>
                      <span className="block">Agents:</span>
                    </h2>
                  </div>
                </div>

                <div className="absolute top-20 left-44 z-10" data-aos="fade-up" data-aos-delay="100">
                  <Image alt="" src="https://inkeep.com/icons/arrow-down-orange.svg" width={74} height={89} />
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 mt-[86px]">
                <div data-aos="fade-up" data-aos-delay="100">
                  <AgentPill
                    href="#"
                    icon="https://inkeep.com/images/meet-your-agents/customer-assistant-icon.svg"
                    label="CUSTOMER ASSISTANT"
                    active
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="150">
                  <AgentPill
                    href="#"
                    icon="https://inkeep.com/images/meet-your-agents/internal-copilot-icon.svg"
                    label="INTERNAL COPILOT"
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="200">
                  <AgentPill
                    href="#"
                    icon="https://inkeep.com/images/meet-your-agents/content-writer-icon.svg"
                    label="CONTENT WRITER"
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="250">
                  <GradientPill
                    icon="https://inkeep.com/images/meet-your-agents/custom-agent-icon.svg"
                    label="CUSTOM AGENT"
                    onClick={() => {}}
                  />
                </div>
              </div>
            </div>

            {/* Right column: big panel */}
            <div
              className="w-full flex-1"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
              data-aos-delay="100"
            >
              <div className="w-full h-[500px] lg:h-[825px] overflow-hidden rounded-2xl relative">
                <Image width={1000} height={825} src={img} alt="img" priority />
                {/* panel content if needed */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// (sampleCode অপরিবর্তিত রাখতে চাইলে নিচে রাখো; UI-তে লাগে না, তাই বাদও দিতে পারো)
const sampleCode = `/* ...your sample code here... */`;

export default MeetAgents;

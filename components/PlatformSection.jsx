// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const FeatureCard = ({
//   imgSrc,
//   imgAlt,
//   titleTop,
//   titleBottom,
//   description,
//   href,
//   bgStyle,
//   bgClassName,
// }) => (
//   <div
//     className={`relative flex flex-col flex-shrink-0 rounded-[54px] px-6 py-8 ${bgClassName ?? ""}`}
//     style={bgStyle}
//   >
//     {/* Illustration */}
//     <div className="relative w-full h-[226px] flex-shrink-0">
//       <Image
//         src={imgSrc}
//         alt={imgAlt}
//         fill
//         sizes="(min-width: 640px) 50vw, 100vw"
//         className="object-contain"
//         priority={false}
//       />
//     </div>

//     {/* Title */}
//     <h3 className="text-primary-text font-neue-haas text-[40px] font-normal leading-[115%] tracking-[-1.2px] mt-8">
//       <span>
//         {titleTop}
//         <br />
//       </span>
//       {titleBottom ? <span>{titleBottom}</span> : null}
//     </h3>

//     {/* Copy */}
//     <p className="flex-grow text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] mt-5">
//       {description}
//     </p>

//     {/* CTA */}
//     <Link href={href} className="w-fit flex items-center gap-[10px] mt-6 group flex-shrink-0">
//       <span className="text-primary-text font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase group-hover:text-blue-primary transition-colors duration-200">
//         Show More
//       </span>
//       <Image
//         src="/icons/arrow-black-up.svg"
//         alt=""
//         width={10}
//         height={11}
//         className="transition-transform group-hover:translate-x-1"
//       />
//     </Link>
//   </div>
// );

// const PlatformSection = () => (
//   <section className="w-full px-4 sm:px-11 py-10 pt-16 lg:pt-[200px] overflow-x-hidden bg-gray-50">
//     <div className="max-w-[1440px] mx-auto">
//       <div className="flex flex-col xl:flex-row justify-between items-start gap-10">
//         {/* Left column */}
//         <div className="w-full xl:w-2/5">
//           <div className="flex flex-col gap-5 text-left items-start">
//             <span className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-left">
//               PLATFORM
//             </span>

//             <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]">
//               <h2>The only no-code + code agent builder</h2>
//             </div>

//             <p className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] text-left max-w-[430px]">
//               Inkeep Agents can be created visually or in code with{" "}
//               <span className="font-normal">full 2-way sync</span>
//               -- so engineering and non-technical teams can collaborate in one platform.
//             </p>

//             <div className="flex items-center gap-6 overflow-visible">
//               <div className="overflow-visible" tabIndex={0}>
//                 <Link
//                   href="/no-code-agent-visual-builder"
//                   className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-dark text-xs sm:text-base font-medium leading-[115%] tracking-[-0.96px] uppercase bg-primary-lighter hover:bg-primary-dark hover:text-white hover:shadow-lg hover:-translate-y-0.5 pr-3 !bg-[#FFE8CF] hover:!bg-[#FFDDB6] !text-primary-text hover:!text-primary-text !border !border-[#FFD3A8] hover:!border-[#FFD3A8]"
//                 >
//                   <span className="relative z-[1] whitespace-nowrap font-jet-brains">
//                     No-Code Builder
//                   </span>
//                   <Image
//                     src="https://inkeep.com/icons/arrow-black.svg"
//                     alt="Arrow"
//                     width={20}
//                     height={20}
//                     className="ml-auto flex-shrink-0"
//                   />
//                 </Link>
//               </div>

//               <div className="overflow-visible" tabIndex={0}>
//                 <Link
//                   href="/developers"
//                   className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-dark text-xs sm:text-base font-medium leading-[115%] tracking-[-0.96px] uppercase bg-primary-lighter hover:bg-primary-dark hover:text-white hover:shadow-lg hover:-translate-y-0.5 pr-3 !bg-[#F3F0FF] hover:!bg-[#E9E3FF] !text-primary-text hover:!text-primary-text !border !border-[#E1DBFF] hover:!border-[#E1DBFF]"
//                 >
//                   <span className="relative z-[1] whitespace-nowrap font-jet-brains">
//                     Developer SDK
//                   </span>
//                   <Image
//                     src="https://inkeep.com/icons/arrow-black.svg"
//                     alt="Arrow"
//                     width={20}
//                     height={20}
//                     className="ml-auto flex-shrink-0"
//                   />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right column */}
//         <div className="relative w-full xl:w-3/5 flex-1">
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
//             <FeatureCard
//               imgSrc="https://inkeep.com/images/developers/ui-components.svg"
//               imgAlt="UI Chat Components"
//               titleTop="UI Chat"
//               titleBottom="Components"
//               description="Create AI assistants and copilots with beautiful, customizable UI experiences."
//               href="/developers"
//               bgStyle={{ background: "linear-gradient(0deg, #FFE8CF 0%, #FFE8CF 100%)" }}
//             />

//             <FeatureCard
//               imgSrc="https://inkeep.com/images/developers/rag-and-data-connectors.svg"
//               imgAlt="Unified Search & RAG"
//               titleTop="Unified Search"
//               titleBottom="& RAG"
//               description="Give Agents comprehensive knowledge about your product and company."
//               href="/developers"
//               bgStyle={{ background: "rgba(225, 219, 255, 0.6)" }}
//             />

//             <FeatureCard
//               imgSrc="https://inkeep.com/images/developers/multi-agent-sdk.svg"
//               imgAlt="Multi-Agent Architecture"
//               titleTop="Multi-Agent"
//               titleBottom="Architecture"
//               description="Create teams of Agents that work together to accomplish complex tasks."
//               href="/developers"
//               bgStyle={{ background: "rgba(213, 225, 255, 0.6)" }}
//             />

//             <FeatureCard
//               imgSrc="https://inkeep.com/images/developers/mcp-and-tools.svg"
//               imgAlt="MCPs and Integrations"
//               titleTop="MCPs and"
//               titleBottom="Integrations"
//               description="Equip Agents with 1-click & custom tools so they can take action and perform tasks."
//               href="/developers"
//               bgStyle={{ background: "rgba(199, 238, 255, 0.6)" }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// export default PlatformSection;


"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import "aos/dist/aos.css";

const FeatureCard = ({
  imgSrc,
  imgAlt,
  titleTop,
  titleBottom,
  description,
  href,
  bgStyle,
  bgClassName,
}) => (
  <div
    className={`relative flex flex-col flex-shrink-0 rounded-[54px] px-6 py-8 ${bgClassName ?? ""}`}
    style={bgStyle}
  >
    {/* Illustration */}
    <div className="relative w-full h-[226px] flex-shrink-0">
      <Image
        src={imgSrc}
        alt={imgAlt}
        fill
        sizes="(min-width: 640px) 50vw, 100vw"
        className="object-contain"
        priority={false}
      />
    </div>

    {/* Title */}
    <h3 className="text-primary-text font-neue-haas text-[40px] font-normal leading-[115%] tracking-[-1.2px] mt-8">
      <span>
        {titleTop}
        <br />
      </span>
      {titleBottom ? <span>{titleBottom}</span> : null}
    </h3>

    {/* Copy */}
    <p className="flex-grow text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] mt-5">
      {description}
    </p>

    {/* CTA */}
    <Link href={href} className="w-fit flex items-center gap-[10px] mt-6 group flex-shrink-0">
      <span className="text-primary-text font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase group-hover:text-blue-primary transition-colors duration-200">
        Show More
      </span>
      <Image
        src="/icons/arrow-black-up.svg"
        alt=""
        width={10}
        height={11}
        className="transition-transform group-hover:translate-x-1"
      />
    </Link>
  </div>
);

const PlatformSection = () => {
  // AOS init (SSR-safe)
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        offset: 40,
        once: true, // বারবার চাইলে false
      });
    });
  }, []);

  return (
    <section className="w-full px-4 sm:px-11 py-10 pt-16 lg:pt-[200px] overflow-x-hidden bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col xl:flex-row justify-between items-start gap-10">
          {/* Left column */}
          <div className="w-full xl:w-2/5">
            <div className="flex flex-col gap-5 text-left items-start">
              <span
                className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-left"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
                data-aos-delay="0"
              >
                PLATFORM
              </span>

              <div
                className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h2>The only no-code + code agent builder</h2>
              </div>

              <p
                className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] text-left max-w-[430px]"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Inkeep Agents can be created visually or in code with{" "}
                <span className="font-normal">full 2-way sync</span>
                -- so engineering and non-technical teams can collaborate in one platform.
              </p>

              <div
                className="flex items-center gap-6 overflow-visible"
                data-aos="fade-up"
                data-aos-delay="250"
              >
                <div className="overflow-visible" tabIndex={0}>
                  <Link
                    href="/no-code-agent-visual-builder"
                    className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-dark text-xs sm:text-base font-medium leading-[115%] tracking-[-0.96px] uppercase bg-primary-lighter hover:bg-primary-dark hover:text-white hover:shadow-lg hover:-translate-y-0.5 pr-3 !bg-[#FFE8CF] hover:!bg-[#FFDDB6] !text-primary-text hover:!text-primary-text !border !border-[#FFD3A8] hover:!border-[#FFD3A8]"
                  >
                    <span className="relative z-[1] whitespace-nowrap font-jet-brains">
                      No-Code Builder
                    </span>
                    <Image
                      src="https://inkeep.com/icons/arrow-black.svg"
                      alt="Arrow"
                      width={20}
                      height={20}
                      className="ml-auto flex-shrink-0"
                    />
                  </Link>
                </div>

                <div className="overflow-visible" tabIndex={0}>
                  <Link
                    href="/developers"
                    className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-dark text-xs sm:text-base font-medium leading-[115%] tracking-[-0.96px] uppercase bg-primary-lighter hover:bg-primary-dark hover:text-white hover:shadow-lg hover:-translate-y-0.5 pr-3 !bg-[#F3F0FF] hover:!bg-[#E9E3FF] !text-primary-text hover:!text-primary-text !border !border-[#E1DBFF] hover:!border-[#E1DBFF]"
                  >
                    <span className="relative z-[1] whitespace-nowrap font-jet-brains">
                      Developer SDK
                    </span>
                    <Image
                      src="https://inkeep.com/icons/arrow-black.svg"
                      alt="Arrow"
                      width={20}
                      height={20}
                      className="ml-auto flex-shrink-0"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div
            className="relative w-full xl:w-3/5 flex-1"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
            data-aos-delay="100"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              {/* কার্ডগুলোতে স্ট্যাগার */}
              <div data-aos="fade-up" data-aos-delay="100">
                <FeatureCard
                  imgSrc="https://inkeep.com/images/developers/ui-components.svg"
                  imgAlt="UI Chat Components"
                  titleTop="UI Chat"
                  titleBottom="Components"
                  description="Create AI assistants and copilots with beautiful, customizable UI experiences."
                  href="/developers"
                  bgStyle={{ background: "linear-gradient(0deg, #FFE8CF 0%, #FFE8CF 100%)" }}
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="150">
                <FeatureCard
                  imgSrc="https://inkeep.com/images/developers/rag-and-data-connectors.svg"
                  imgAlt="Unified Search & RAG"
                  titleTop="Unified Search"
                  titleBottom="& RAG"
                  description="Give Agents comprehensive knowledge about your product and company."
                  href="/developers"
                  bgStyle={{ background: "rgba(225, 219, 255, 0.6)" }}
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="200">
                <FeatureCard
                  imgSrc="https://inkeep.com/images/developers/multi-agent-sdk.svg"
                  imgAlt="Multi-Agent Architecture"
                  titleTop="Multi-Agent"
                  titleBottom="Architecture"
                  description="Create teams of Agents that work together to accomplish complex tasks."
                  href="/developers"
                  bgStyle={{ background: "rgba(213, 225, 255, 0.6)" }}
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="250">
                <FeatureCard
                  imgSrc="https://inkeep.com/images/developers/mcp-and-tools.svg"
                  imgAlt="MCPs and Integrations"
                  titleTop="MCPs and"
                  titleBottom="Integrations"
                  description="Equip Agents with 1-click & custom tools so they can take action and perform tasks."
                  href="/developers"
                  bgStyle={{ background: "rgba(199, 238, 255, 0.6)" }}
                />
              </div>
            </div>
          </div>
          {/* /Right column */}
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;


// "use client";

// import Image from "next/image";
// import Link from "next/link";

// const STEPS = [
//   {
//     id: 1,
//     title: "Connect data & tools",
//     desc: "Give Agents the right sources, apps and APIs for their tasks.",
//     icon: "https://inkeep.com/images/use-cases/step-1.svg",
//     dotLine: "https://inkeep.com/images/use-cases/step-1.svg",
//     alt: "Step 1",
//   },
//   {
//     id: 2,
//     title: "Test and Validate",
//     desc: "Agents do end-to-end tests so you can trust their work.",
//     icon: "	https://inkeep.com/images/use-cases/step-2.svg",
//     dotLine: "/images/use-cases/line-with-dots-blue.svg",
//     alt: "Step 2",
//   },
//   {
//     id: 3,
//     title: "Rollout",
//     desc: "Deploy agents to your customers or internal teams.",
//     icon: "https://inkeep.com/images/use-cases/step-3.svg",
//     dotLine: "/images/use-cases/line-with-dots-blue.svg",
//     alt: "Step 3",
//   },
//   {
//     id: 4,
//     title: "Monitor & Improve",
//     desc: "Monitor and improve agents with intelligent reporting.",
//     icon: "	https://inkeep.com/images/use-cases/step-4.svg",
//     dotLine: null, // last card has no connector
//     alt: "Step 4",
//   },
// ];

// const EnterpriseSolutions = () => {
//   return (
//     <section className="w-full px-4 sm:px-11 py-24 lg:pt-[100px] bg-gray-50">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex flex-col gap-5 text-center items-center mb-16">
//           <span className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-center">
//             ENTERPRISE SOLUTIONS
//           </span>

//           <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-center">
//             <h2>How we partner with you</h2>
//           </div>

//           <p className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] text-center max-w-3xl">
//             Our Agent Engineering team provides ready-to-deploy AI Agents that
//             <span className="lg:hidden"> integrate with your systems and deliver on key scenarios.</span>
//             <br className="hidden lg:block" />
//             <span className="hidden lg:inline"> integrate with your systems and deliver on key scenarios.</span>
//           </p>
//         </div>

//         {/* Steps */}
//         <div className="relative">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
//             {STEPS.map((s, idx) => (
//               <div key={s.id} className="relative flex flex-col items-center text-center">
//                 <div className="mb-8 relative">
//                   <Image
//                     alt={s.alt}
//                     src={s.icon}
//                     width={90}
//                     height={90}
//                     className="object-contain"
//                     priority={idx === 0}
//                   />

//                   {/* numbered badge */}
//                   <div className="absolute -bottom-1.5 -left-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
//                     <span className="text-white text-xs font-medium font-neue-haas">
//                       {s.id}
//                     </span>
//                   </div>

//                   {/* connector line (desktop only) for first 3 cards) */}
//                   {/* {s.dotLine && (
//                     <div className="hidden lg:block absolute top-1/2 left-full -translate-y-1/2 w-[calc((100vw-1280px)/2+((1280px-360px)/3)-45px)] max-w-[calc((1280px-360px)/3-45px)] min-w-[60px]">
//                       <Image
//                         alt=""
//                         src={s.dotLine}
//                         width={120}
//                         height={20}
//                         className="w-full h-auto object-contain"
//                       />
//                     </div>
//                   )} */}
//                 </div>

//                 <h3 className="text-primary-text font-neue-haas text-[28px] font-normal leading-[110%] tracking-[-0.288px] mb-4">
//                   {s.title}
//                 </h3>
//                 <p className="text-primary-text font-noto-serif text-sm font-light leading-[125%] tracking-[-0.28px]">
//                   {s.desc}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* CTA */}
//         <div className="flex justify-center mt-16">
//           <Link
//             href="/enterprise"
//             className="flex bg-[#FFF5E1] items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-text text-sm sm:text-base font-medium leading-[115%] tracking-[-0.64px] uppercase bg-surface-alt border border-primary-text hover:bg-primary-lighter hover:border-primary hover:text-primary-dark pr-3"
//           >
//             <span className="relative z-[1] whitespace-nowrap font-jet-brains">Enterprise Platform</span>
//             <Image
//               alt="Arrow"
//               src="https://inkeep.com/icons/arrow-black.svg"
//               width={20}
//               height={20}
//               className="ml-auto flex-shrink-0"
//             />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default EnterpriseSolutions;


"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import "aos/dist/aos.css";

const STEPS = [
  {
    id: 1,
    title: "Connect data & tools",
    desc: "Give Agents the right sources, apps and APIs for their tasks.",
    icon: "https://inkeep.com/images/use-cases/step-1.svg",
    dotLine: "https://inkeep.com/images/use-cases/step-1.svg",
    alt: "Step 1",
  },
  {
    id: 2,
    title: "Test and Validate",
    desc: "Agents do end-to-end tests so you can trust their work.",
    icon: "https://inkeep.com/images/use-cases/step-2.svg",
    dotLine: "/images/use-cases/line-with-dots-blue.svg",
    alt: "Step 2",
  },
  {
    id: 3,
    title: "Rollout",
    desc: "Deploy agents to your customers or internal teams.",
    icon: "https://inkeep.com/images/use-cases/step-3.svg",
    dotLine: "/images/use-cases/line-with-dots-blue.svg",
    alt: "Step 3",
  },
  {
    id: 4,
    title: "Monitor & Improve",
    desc: "Monitor and improve agents with intelligent reporting.",
    icon: "https://inkeep.com/images/use-cases/step-4.svg",
    dotLine: null,
    alt: "Step 4",
  },
];

const EnterpriseSolutions = () => {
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

  // responsive columns -> 1 / 2 / 4 (xs / md / lg)
  const [cols, setCols] = useState(1);
  useEffect(() => {
    const computeCols = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) return 4; // lg
      if (window.matchMedia("(min-width: 768px)").matches) return 2;  // md
      return 1; // xs
    };
    const update = () => setCols(computeCols());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // per-row left→right stagger
  const base = 80;   // ms
  const step = 140;  // ms
  const delays = useMemo(
    () => STEPS.map((_, i) => base + (i % cols) * step),
    [cols]
  );

  return (
    <section className="w-full px-4 sm:px-11 py-24 lg:pt-[100px] bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-5 text-center items-center mb-16">
          <span
            className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-center"
            data-aos="fade-up"
            data-aos-delay="0"
          >
            ENTERPRISE SOLUTIONS
          </span>

          <div
            className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-center"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h2>How we partner with you</h2>
          </div>

          <p
            className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] text-center max-w-3xl"
            data-aos="fade-up"
            data-aos-delay="180"
          >
            Our Agent Engineering team provides ready-to-deploy AI Agents that
            <span className="lg:hidden"> integrate with your systems and deliver on key scenarios.</span>
            <br className="hidden lg:block" />
            <span className="hidden lg:inline"> integrate with your systems and deliver on key scenarios.</span>
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {STEPS.map((s, idx) => (
              // wrapper with fade-right + left→right stagger per row
              <div
                key={s.id}
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-delay={delays[idx]}
                className="relative flex flex-col items-center text-center"
              >
                <div className="mb-8 relative">
                  <Image
                    alt={s.alt}
                    src={s.icon}
                    width={90}
                    height={90}
                    className="object-contain"
                    priority={idx === 0}
                  />

                  {/* numbered badge */}
                  <div className="absolute -bottom-1.5 -left-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium font-neue-haas">
                      {s.id}
                    </span>
                  </div>
                </div>

                <h3 className="text-primary-text font-neue-haas text-[28px] font-normal leading-[110%] tracking-[-0.288px] mb-4">
                  {s.title}
                </h3>
                <p className="text-primary-text font-noto-serif text-sm font-light leading-[125%] tracking-[-0.28px]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="flex justify-center mt-16"
          data-aos="fade-up"
          data-aos-delay={base + (cols - 1) * step}
        >
          <Link
            href="/enterprise"
            className="flex bg-[#FFF5E1] items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-text text-sm sm:text-base font-medium leading-[115%] tracking-[-0.64px] uppercase bg-surface-alt border border-primary-text hover:bg-primary-lighter hover:border-primary hover:text-primary-dark pr-3"
          >
            <span className="relative z-[1] whitespace-nowrap font-jet-brains">Enterprise Platform</span>
            <Image
              alt="Arrow"
              src="https://inkeep.com/icons/arrow-black.svg"
              width={20}
              height={20}
              className="ml-auto flex-shrink-0"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseSolutions;




// import Link from "next/link";
// import Image from "next/image";

// const HeroNoCodeAgents = () => {
//   return (
//     <section className="w-full px-4 sm:px-11 py-24 lg:pt-[100px] overflow-hidden bg-gray-50">
//       <div className="max-w-[1440px] mx-auto">
//         {/* Desktop layout */}
//         <div className="hidden lg:flex items-center justify-between gap-6">
//           {/* Left copy */}
//           <div className="flex-[0_1_62%] min-w-0">
//             <div className="flex flex-col text-left items-start w-full relative z-10 gap-12">
//               <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[56px] xl:text-[60px] font-normal leading-[95%] tracking-[-0.64px]">
//                 <h2>
//                   <span className="inline md:block mr-1 md:mr-0">
//                     Empower your team and users.
//                   </span>
//                   <span className="inline md:block mr-1 md:mr-0">
//                     Build AI Agents you can trust.
//                   </span>
//                   <span className="inline md:block">...with or without code.</span>
//                 </h2>
//               </div>

//               <div className="flex items-center gap-6 overflow-visible">
//                 {/* Start Building (text link w/ tiny dot) */}
//                 <div className="overflow-visible" tabIndex={0}>
//                   <Link
//                     href="/get-started"
//                     className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-auto px-0 text-primary-text text-base sm:text-xl font-normal leading-[115%] tracking-[-0.8px] relative bg-transparent border-none hover:text-primary underline-offset-4 hover:underline"
//                   >
//                     <div className="z-0 pointer-events-none absolute top-[-1px] left-[-1.5px] size-2 bg-purple-light rounded-xs flex-shrink-0" />
//                     <span className="relative z-[1] whitespace-nowrap font-jet-brains">
//                       START BUILDING
//                     </span>
//                   </Link>
//                 </div>

//                 {/* Get a demo (pill button) */}
//                 <div className="overflow-visible" tabIndex={0}>
//                   <Link
//                     href="/demo"
//                     className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-text text-sm sm:text-base font-medium leading-[115%] tracking-[-0.64px] uppercase bg-surface-alt border border-primary-text hover:bg-primary-lighter hover:border-primary hover:text-primary-dark pr-3"
//                   >
//                     <span className="relative z-[1] whitespace-nowrap font-jet-brains">
//                       Get a demo
//                     </span>
//                     <Image
//                       alt="Arrow"
//                       src="https://inkeep.com/icons/arrow-black.svg"
//                       width={20}
//                       height={20}
//                       className="ml-auto flex-shrink-0"
//                     />
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right visual */}
//           <div className="flex-[0_1_38%] flex items-center justify-end" aria-hidden="true">
//             <Image
//               alt=""
//               src="https://inkeep.com/images/no-code-agent-visual-builder/blue-shapes.svg"
//               width={520}
//               height={422}
//               className="h-auto w-[min(100%,520px)] object-contain"
//               priority
//             />
//           </div>
//         </div>

//         {/* Mobile layout */}
//         <div className="flex flex-col items-start gap-8 lg:hidden">
//           <div className="flex flex-col text-left items-start w-full relative z-10 gap-12">
//             <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] font-normal leading-[95%] tracking-[-0.64px]">
//               <h2>
//                 <span className="inline md:block mr-1 md:mr-0">
//                   Empower your team and users.
//                 </span>
//                 <span className="inline md:block mr-1 md:mr-0">
//                   Build AI Agents you can trust.
//                 </span>
//                 <span className="inline md:block">...with or without code.</span>
//               </h2>
//             </div>

//             <div className="flex items-center gap-6 overflow-visible">
//               <div className="overflow-visible" tabIndex={0}>
//                 <Link
//                   href="/get-started"
//                   className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-auto px-0 text-primary-text text-base sm:text-xl font-normal leading-[115%] tracking-[-0.8px] relative bg-transparent border-none hover:text-primary underline-offset-4 hover:underline"
//                 >
//                   <div className="z-0 pointer-events-none absolute top-[-1px] left-[-1.5px] size-2 bg-purple-light rounded-xs flex-shrink-0" />
//                   <span className="relative z-[1] whitespace-nowrap font-jet-brains">
//                     START BUILDING
//                   </span>
//                 </Link>
//               </div>

//               <div className="overflow-visible" tabIndex={0}>
//                 <Link
//                   href="/demo"
//                   className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-text text-sm sm:text-base font-medium leading-[115%] tracking-[-0.64px] uppercase bg-surface-alt border border-primary-text hover:bg-primary-lighter hover:border-primary hover:text-primary-dark pr-3"
//                 >
//                   <span className="relative z-[1] whitespace-nowrap font-jet-brains">
//                     Get a demo
//                   </span>
//                   <Image
//                     alt="Arrow"
//                     src="https://inkeep.com/icons/arrow-black.svg"
//                     width={20}
//                     height={20}
//                     className="ml-auto flex-shrink-0"
//                   />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroNoCodeAgents;

"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect } from "react";
import "aos/dist/aos.css";

const HeroNoCodeAgents = () => {
  // AOS init (SSR-safe)
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        offset: 40,
        once: true, // বারবার দেখতে চাইলে false
      });
    });
  }, []);

  return (
    <section className="w-full px-4 sm:px-11 py-24 lg:pt-[100px] overflow-hidden bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        {/* Desktop layout */}
        <div className="hidden lg:flex items-center justify-between gap-6">
          {/* Left copy */}
          <div className="flex-[0_1_62%] min-w-0" data-aos="fade-up" data-aos-delay="0">
            <div className="flex flex-col text-left items-start w-full relative z-10 gap-12">
              <div
                className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[56px] xl:text-[60px] font-normal leading-[95%] tracking-[-0.64px]"
              >
                <h2>
                  <span className="inline md:block mr-1 md:mr-0" data-aos="fade-up" data-aos-delay="50">
                    Empower your team and users.
                  </span>
                  <span className="inline md:block mr-1 md:mr-0" data-aos="fade-up" data-aos-delay="120">
                    Build AI Agents you can trust.
                  </span>
                  <span className="inline md:block" data-aos="fade-up" data-aos-delay="190">
                    ...with or without code.
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-6 overflow-visible" data-aos="fade-up" data-aos-delay="260">
                {/* Start Building (text link w/ tiny dot) */}
                <div className="overflow-visible" tabIndex={0}>
                  <Link
                    href="/get-started"
                    className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-auto px-0 text-primary-text text-base sm:text-xl font-normal leading-[115%] tracking-[-0.8px] relative bg-transparent border-none hover:text-primary underline-offset-4 hover:underline"
                  >
                    <div className="z-0 pointer-events-none absolute top-[-1px] left-[-1.5px] size-2 bg-purple-light rounded-xs flex-shrink-0" />
                    <span className="relative z-[1] whitespace-nowrap font-jet-brains">
                      START BUILDING
                    </span>
                  </Link>
                </div>

                {/* Get a demo (pill button) */}
                <div className="overflow-visible" tabIndex={0}>
                  <Link
                    href="/demo"
                    className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-text text-sm sm:text-base font-medium leading-[115%] tracking-[-0.64px] uppercase bg-surface-alt border border-primary-text hover:bg-primary-lighter hover:border-primary hover:text-primary-dark pr-3"
                  >
                    <span className="relative z-[1] whitespace-nowrap font-jet-brains">
                      Get a demo
                    </span>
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
            </div>
          </div>

          {/* Right visual */}
          <div
            className="flex-[0_1_38%] flex items-center justify-end"
            aria-hidden="true"
            data-aos="fade-left"
            data-aos-delay="140"
          >
            <Image
              alt=""
              src="https://inkeep.com/images/no-code-agent-visual-builder/blue-shapes.svg"
              width={520}
              height={422}
              className="h-auto w-[min(100%,520px)] object-contain"
              priority
            />
          </div>
        </div>

        {/* Mobile layout */}
        <div className="flex flex-col items-start gap-8 lg:hidden">
          <div className="flex flex-col text-left items-start w-full relative z-10 gap-12">
            <div
              className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] font-normal leading-[95%] tracking-[-0.64px]"
              data-aos="fade-up"
              data-aos-delay="0"
            >
              <h2>
                <span className="inline md:block mr-1 md:mr-0" data-aos="fade-up" data-aos-delay="60">
                  Empower your team and users.
                </span>
                <span className="inline md:block mr-1 md:mr-0" data-aos="fade-up" data-aos-delay="130">
                  Build AI Agents you can trust.
                </span>
                <span className="inline md:block" data-aos="fade-up" data-aos-delay="200">
                  ...with or without code.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-6 overflow-visible" data-aos="fade-up" data-aos-delay="260">
              <div className="overflow-visible" tabIndex={0}>
                <Link
                  href="/get-started"
                  className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-auto px-0 text-primary-text text-base sm:text-xl font-normal leading-[115%] tracking-[-0.8px] relative bg-transparent border-none hover:text-primary underline-offset-4 hover:underline"
                >
                  <div className="z-0 pointer-events-none absolute top-[-1px] left-[-1.5px] size-2 bg-purple-light rounded-xs flex-shrink-0" />
                  <span className="relative z-[1] whitespace-nowrap font-jet-brains">
                    START BUILDING
                  </span>
                </Link>
              </div>

              <div className="overflow-visible" tabIndex={0}>
                <Link
                  href="/demo"
                  className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 text-primary-text text-sm sm:text-base font-medium leading-[115%] tracking-[-0.64px] uppercase bg-surface-alt border border-primary-text hover:bg-primary-lighter hover:border-primary hover:text-primary-dark pr-3"
                >
                  <span className="relative z-[1] whitespace-nowrap font-jet-brains">
                    Get a demo
                  </span>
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
          </div>

          {/* Optional: mobile visual under text */}
          <div className="w-full flex justify-center" data-aos="fade-up" data-aos-delay="320" aria-hidden="true">
            <Image
              alt=""
              src="https://inkeep.com/images/no-code-agent-visual-builder/blue-shapes.svg"
              width={520}
              height={422}
              className="h-auto w-full max-w-[520px] object-contain"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroNoCodeAgents;


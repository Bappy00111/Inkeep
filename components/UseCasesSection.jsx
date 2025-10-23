// 'use client';

// import Link from 'next/link';
// import Image from 'next/image';
// import React from 'react';

// const CARDS = [
//   { href: "/use-cases/b2b-customer-support", eyebrow: "FOR CUSTOMER EXPERIENCE", title: "B2B Customer Support", imgAlt: "B2B Customer Support", imgSrc: "	https://inkeep.com/images/use-cases/b2b-customer-support-card-image.svg" },
//   { href: "/use-cases/b2c-customer-service", eyebrow: "FOR CUSTOMER EXPERIENCE", title: "B2C Customer Service", imgAlt: "B2C Customer Service", imgSrc: "https://inkeep.com/images/use-cases/b2c-customer-service-card-image.svg" },
//   { href: "/use-cases/documentation-teams", eyebrow: "FOR PRODUCT", title: "Documentation Teams", imgAlt: "Documentation Teams", imgSrc: "https://inkeep.com/images/use-cases/documentation-teams-card-image.svg" },
//   { href: "/use-cases/product-teams", eyebrow: "FOR PRODUCT", title: "Product Teams", imgAlt: "Product Teams", imgSrc: "https://inkeep.com/images/use-cases/product-teams-card-image.svg" },
//   { href: "/use-cases/marketing-teams", eyebrow: "FOR GTM", title: "Marketing Teams", imgAlt: "Marketing Teams", imgSrc: "https://inkeep.com/images/use-cases/marketing-teams-card-image.svg" },
//   { href: "/use-cases/sales", eyebrow: "FOR GTM", title: "Sales", imgAlt: "Sales", imgSrc: "https://inkeep.com/images/use-cases/sales-card-image.svg" },
// ];

// const UseCasesSection = () => (
//   <section
//     id="use-cases"
//     className="w-full px-4 sm:px-11 pt-24 pb-20  lg:pt-[100px] overflow-hidden bg-gray-50"
//   >
//     <div className="max-w-[1440px] mx-auto">
//       {/* Header */}
//       <div className="flex flex-col gap-5 text-center items-center">
//         <span className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-center">
//           Use Cases
//         </span>

//         <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-center">
//           <h2>Agents for every team</h2>
//         </div>

//         <p className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] text-center max-w-3xl">
//           Ship Agents that your teams can manage, control, and trust.
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="mt-16 lg:mt-[120px] relative">
//         {/* Decorative images */}
//         <div className="absolute -top-40 xl:-top-40 right-10 sm:right-80 z-10">
//           <Image
//             alt=""
//             src="https://inkeep.com/icons/arrow-down-long-orange.svg"
//             width={36}
//             height={131}
//             loading="lazy"
//           />
//         </div>

//         <div className="absolute -bottom-24 left-10 z-10">
//           <Image
//             alt=""
//             src="https://inkeep.com/icons/lights-splash-orange.svg"
//             width={80}
//             height={80}
//             loading="lazy"
//             className="w-16 h-16 lg:w-20 lg:h-20"
//           />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {CARDS.map((card) => (
//             <div className="w-full bg-[#FBF9F4] rounded-[50px] border" key={card.href}>
//               <Link className="block" href={card.href}>
//                 <div className="group flex h-[361px] px-4 lg:px-5 py-5 flex-col justify-between items-center gap-5 rounded-[50px] bg-surface mix-blend-darken relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
//                   {/* Hover overlay */}
//                   <div className="absolute inset-0 bg-gradient-to-br from-primary-lighter/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white shadow rounded-md" />

//                   <div className="relative h-full z-10 flex flex-col items-center gap-1 justify-between text-left ">
//                     {/* Eyebrow + title */}
//                     <div className="w-full flex flex-col items-left gap-5 px-2 lg:px-10 mt-7">
//                       <span className="text-primary-text font-jet-brains text-sm lg:text-base font-medium leading-[115%] tracking-[-0.84px] lg:tracking-[-0.96px] uppercase">
//                         {card.eyebrow}
//                       </span>
//                       <h3 className="text-primary-text font-neue-haas text-[32px] lg:text-[40px] font-normal leading-[115%] tracking-[-0.32px] lg:tracking-[-0.4px] max-w-[280px]">
//                         {card.title}
//                       </h3>
//                     </div>

//                     {/* Card image */}
//                     <div className="relative w-[256px] h-[98px]">
//                       <Image
//                         alt={card.imgAlt}
//                         src={card.imgSrc}
//                         fill
//                         className="object-contain"
//                         sizes="256px"
//                         priority={false}
//                       />
//                     </div>

//                     {/* Divider line */}
//                     <div className="relative w-full" style={{ aspectRatio: '380 / 2' }}>
//                       <Image
//                         alt=""
//                         src="/icons/line-blue.svg"
//                         fill
//                         className="object-contain"
//                         sizes="100vw"
//                       />
//                     </div>

//                     {/* CTA */}
//                     <div className="w-full lg:w-[259px] h-12 flex items-center justify-between gap-2 group/link">
//                       <span className="text-[#3784ff] font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase group-hover:underline">
//                         LEARN MORE
//                       </span>
//                       <Image
//                         alt="Arrow"
//                         src="https://inkeep.com/icons/arrow-blue.svg"
//                         width={20}
//                         height={20}
//                         loading="lazy"
//                         className="transition-transform duration-200 group-hover/link:translate-x-1"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   </section>
// );

// export default UseCasesSection;




"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect } from "react";
import "aos/dist/aos.css";

const CARDS = [
  { href: "/use-cases/b2b-customer-support", eyebrow: "FOR CUSTOMER EXPERIENCE", title: "B2B Customer Support", imgAlt: "B2B Customer Support", imgSrc: "https://inkeep.com/images/use-cases/b2b-customer-support-card-image.svg" },
  { href: "/use-cases/b2c-customer-service", eyebrow: "FOR CUSTOMER EXPERIENCE", title: "B2C Customer Service", imgAlt: "B2C Customer Service", imgSrc: "https://inkeep.com/images/use-cases/b2c-customer-service-card-image.svg" },
  { href: "/use-cases/documentation-teams", eyebrow: "FOR PRODUCT", title: "Documentation Teams", imgAlt: "Documentation Teams", imgSrc: "https://inkeep.com/images/use-cases/documentation-teams-card-image.svg" },
  { href: "/use-cases/product-teams", eyebrow: "FOR PRODUCT", title: "Product Teams", imgAlt: "Product Teams", imgSrc: "https://inkeep.com/images/use-cases/product-teams-card-image.svg" },
  { href: "/use-cases/marketing-teams", eyebrow: "FOR GTM", title: "Marketing Teams", imgAlt: "Marketing Teams", imgSrc: "https://inkeep.com/images/use-cases/marketing-teams-card-image.svg" },
  { href: "/use-cases/sales", eyebrow: "FOR GTM", title: "Sales", imgAlt: "Sales", imgSrc: "https://inkeep.com/images/use-cases/sales-card-image.svg" },
];

const UseCasesSection = () => {
  // AOS init (SSR-safe)
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        offset: 40,
        once: true, // বারবার চালাতে চাইলে false
      });
    });
  }, []);

  return (
    <section
      id="use-cases"
      className="w-full px-4 sm:px-11 pt-24 pb-20 lg:pt-[100px] overflow-hidden bg-gray-50"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-5 text-center items-center">
          <span
            className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-center"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
            data-aos-delay="0"
          >
            Use Cases
          </span>

          <div
            className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-center"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h2>Agents for every team</h2>
          </div>

          <p
            className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px] text-center max-w-3xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Ship Agents that your teams can manage, control, and trust.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 lg:mt-[120px] relative">
          {/* Decorative images (optional animate) */}
          <div
            className="absolute -top-40 xl:-top-40 right-10 sm:right-80 z-10"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <Image
              alt=""
              src="https://inkeep.com/icons/arrow-down-long-orange.svg"
              width={36}
              height={131}
              loading="lazy"
            />
          </div>

          <div
            className="absolute -bottom-24 left-10 z-10"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <Image
              alt=""
              src="https://inkeep.com/icons/lights-splash-orange.svg"
              width={80}
              height={80}
              loading="lazy"
              className="w-16 h-16 lg:w-20 lg:h-20"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CARDS.map((card, i) => (
              <div
                key={card.href}
                className="w-full bg-[#FBF9F4] rounded-[50px] border"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
                data-aos-delay={100 + i * 100} // স্ট্যাগার
              >
                <Link className="block" href={card.href}>
                  <div className="group flex h-[361px] px-4 lg:px-5 py-5 flex-col justify-between items-center gap-5 rounded-[50px] bg-surface mix-blend-darken relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-lighter/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white shadow rounded-md" />

                    <div className="relative h-full z-10 flex flex-col items-center gap-1 justify-between text-left ">
                      {/* Eyebrow + title */}
                      <div className="w-full flex flex-col items-left gap-5 px-2 lg:px-10 mt-7">
                        <span className="text-primary-text font-jet-brains text-sm lg:text-base font-medium leading-[115%] tracking-[-0.84px] lg:tracking-[-0.96px] uppercase">
                          {card.eyebrow}
                        </span>
                        <h3 className="text-primary-text font-neue-haas text-[32px] lg:text-[40px] font-normal leading-[115%] tracking-[-0.32px] lg:tracking-[-0.4px] max-w-[280px]">
                          {card.title}
                        </h3>
                      </div>

                      {/* Card image */}
                      <div className="relative w-[256px] h-[98px]">
                        <Image
                          alt={card.imgAlt}
                          src={card.imgSrc}
                          fill
                          className="object-contain"
                          sizes="256px"
                          loading="lazy"
                        />
                      </div>

                      {/* Divider line */}
                      <div className="relative w-full" style={{ aspectRatio: "380 / 2" }}>
                        <Image
                          alt=""
                          src="/icons/line-blue.svg"
                          fill
                          className="object-contain"
                          sizes="100vw"
                        />
                      </div>

                      {/* CTA */}
                      <div className="w-full lg:w-[259px] h-12 flex items-center justify-between gap-2 group/link">
                        <span className="text-[#3784ff] font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase group-hover:underline">
                          LEARN MORE
                        </span>
                        <Image
                          alt="Arrow"
                          src="https://inkeep.com/icons/arrow-blue.svg"
                          width={20}
                          height={20}
                          loading="lazy"
                          className="transition-transform duration-200 group-hover/link:translate-x-1"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;


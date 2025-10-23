// "use client";

// import { useMemo, useRef, useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";

// const BENEFITS = [
//   {
//     id: "intelligent-audits",
//     number: "01",
//     title: "Intelligent Audits",
//     blurb:
//       "Automatically monitor performance with out-of-the-box metrics. View full traces and integrate with any observability tool.",
//     imageAlt: "Intelligent Audits",
//     imageSrc:
//       "https://inkeep.com/images/key-benefits/intelligent-audits-card-image.svg",
//   },
//   {
//     id: "ai-reporting",
//     number: "02",
//     title: "AI Powered Reporting",
//     blurb:
//       "Get insights on what users are asking, where there's missing content, and where Agents could use a hand.",
//     imageAlt: "AI Powered Reporting",
//     imageSrc:
//       "https://inkeep.com/images/key-benefits/AI-powered-reporting-card-image.svg",
//   },
//   {
//     id: "pii-removal",
//     number: "03",
//     title: "PII Removal & Data Controls",
//     blurb:
//       "Remove sensitive data from being processed and customize data retention periods.",
//     imageAlt: "PII Removal & Data Controls",
//     imageSrc:
//       "https://inkeep.com/images/key-benefits/PII-removal-data-controls-card-image.svg",
//   },
//   {
//     id: "auth-permissions",
//     number: "04",
//     title: "Authentication and Permissions",
//     blurb:
//       "Respect user-level permissions and use Credential Management to keep Agents scoped to what they need to do.",
//     imageAlt: "Authentication and Permissions",
//     imageSrc:
//       "https://inkeep.com/images/key-benefits/authentication-permissions-card-image.svg",
//   },
// ];

// const BenefitRow = ({ benefit, expanded, onToggle }) => {
//   const contentRef = useRef(null);
//   const [height, setHeight] = useState(0);

//   useEffect(() => {
//     if (!contentRef.current) return;
//     setHeight(expanded ? contentRef.current.scrollHeight : 0);
//   }, [expanded]);

//   useEffect(() => {
//     const onResize = () => {
//       if (expanded && contentRef.current) {
//         setHeight(contentRef.current.scrollHeight);
//       }
//     };
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, [expanded]);

//   return (
//     <div className="w-full flex flex-col items-start gap-4 cursor-pointer">
//       <button
//         type="button"
//         className="w-full flex items-center justify-between"
//         aria-expanded={expanded}
//         aria-controls={`${benefit.id}-content`}
//         onClick={onToggle}
//       >
//         <div className="flex flex-col items-start text-left">
//           <span className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase">
//             {benefit.number}
//           </span>
//           <h3 className="text-primary-text font-neue-haas text-xl lg:text-3xl font-normal leading-[115%] tracking-[-0.217px] lg:tracking-[-0.3px]">
//             {benefit.title}
//           </h3>
//         </div>

//         <Image
//           src="https://inkeep.com/icons/arrow-black-down.svg"
//           alt=""
//           width={24}
//           height={24}
//           className={`w-4 h-4 lg:w-6 lg:h-6 flex-shrink-0 transition-transform duration-300 ${
//             expanded ? "rotate-180" : "rotate-0"
//           }`}
//         />
//       </button>

//       <div
//         id={`${benefit.id}-content`}
//         ref={contentRef}
//         style={{ height }}
//         className="overflow-hidden w-full transition-[height] duration-300"
//       >
//         <p className="text-muted font-noto-serif text-sm lg:text-xl lg:leading-[125%] tracking-[-0.28px] lg:tracking-[-0.4px] pl-4 lg:pl-12">
//           {benefit.blurb}
//         </p>

//         {/* Mobile image */}
//         <div className="relative w-full h-[300px] mt-6 rounded-2xl overflow-hidden lg:hidden">
//           <Image
//             alt={benefit.imageAlt}
//             src={benefit.imageSrc}
//             fill
//             className="object-contain"
//             sizes="(max-width:1024px) 100vw, 0"
//           />
//         </div>
//       </div>

//       <div className="w-full h-px bg-primary-text" />
//     </div>
//   );
// };

// const KeyBenefitsSection = () => {
//   // শুরুতে কিছুই খোলা না
//   const [expandedIndex, setExpandedIndex] = useState(-1);

//   const active = useMemo(() => {
//     if (expandedIndex < 0) return null;
//     return BENEFITS[Math.min(expandedIndex, BENEFITS.length - 1)];
//   }, [expandedIndex]);

//   return (
//     <section className="w-full px-4 sm:px-11 py-32 lg:pt-[200px] bg-gray-50 overflow-hidden">
//       <div className="max-w-[1440px] mx-auto">
//         {/* Mobile (accordion + image inside panel) */}
//         <div className="flex flex-col lg:hidden">
//           <div className="flex flex-col gap-5 text-left items-start mb-8">
//             <span className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-left">
//               KEY BENEFITS
//             </span>

//             <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]">
//               <h2>
//                 <span className="inline md:block mr-1 md:mr-0">
//                   Enterprise-grade tools
//                 </span>
//                 <span className="inline md:block">to build trust</span>
//               </h2>
//             </div>
//           </div>

//           <p className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px]">
//             Visit our{" "}
//             <Link
//               className="underline decoration-primary decoration-[1.25px] underline-offset-2 break-words"
//               href="/security"
//             >
//               security center
//             </Link>{" "}
//             to learn more.
//           </p>

//           <div className="w-full flex flex-col items-start gap-8 mt-8">
//             {BENEFITS.map((b, i) => (
//               <BenefitRow
//                 key={b.id}
//                 benefit={b}
//                 expanded={expandedIndex === i}
//                 onToggle={() =>
//                   setExpandedIndex((idx) => (idx === i ? -1 : i))
//                 }
//               />
//             ))}
//           </div>
//         </div>

//         {/* Desktop (always 50/50 split) */}
//         <div className="hidden lg:flex flex-row items-start gap-10">
//           {/* Left: 50% */}
//           <div className="w-full lg:w-1/2 h-auto lg:h-[710px] flex flex-col items-start justify-between gap-[80px] lg:gap-10">
//             <div className="flex flex-col gap-5 text-left items-start">
//               <span className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-left">
//                 SECURITY &amp; REPORTING
//               </span>

//               <div className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]">
//                 <h2>
//                   <span className="inline lg:block mr-1 lg:mr-0">
//                     All the tools you need
//                   </span>
//                   <span className="inline lg:block">to build confidence</span>
//                 </h2>
//               </div>
//             </div>

//             <p className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px]">
//               Visit our{" "}
//               <Link
//                 className="underline decoration-primary decoration-[1.25px] underline-offset-2 break-words"
//                 href="/security"
//               >
//                 security center
//               </Link>{" "}
//               to learn more.
//             </p>

//             <div className="w-full flex flex-col items-start gap-8">
//               {BENEFITS.map((b, i) => (
//                 <BenefitRow
//                   key={b.id}
//                   benefit={b}
//                   expanded={expandedIndex === i}
//                   onToggle={() =>
//                     setExpandedIndex((idx) => (idx === i ? -1 : i))
//                   }
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Right: 50% — box always present; image fades in/out */}
//           <div className="w-full lg:w-1/2">
//             <div className="relative w-full h-[400px] lg:h-[710px] flex items-center justify-center rounded-[54px] overflow-hidden">
//               <div className="w-full h-full flex items-center justify-center p-8">
//                 {/* keep layout; hide image when none selected */}
//                 <Image
//                   alt={active ? active.imageAlt : ""}
//                   src={active ? active.imageSrc : "data:,"}
//                   fill
//                   className={`object-contain transition-opacity duration-300 ${
//                     active ? "opacity-100" : "opacity-0"
//                   }`}
//                   sizes="50vw"
//                   priority
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default KeyBenefitsSection;

"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import "aos/dist/aos.css";

const BENEFITS = [
  {
    id: "intelligent-audits",
    number: "01",
    title: "Intelligent Audits",
    blurb:
      "Automatically monitor performance with out-of-the-box metrics. View full traces and integrate with any observability tool.",
    imageAlt: "Intelligent Audits",
    imageSrc:
      "https://inkeep.com/images/key-benefits/intelligent-audits-card-image.svg",
  },
  {
    id: "ai-reporting",
    number: "02",
    title: "AI Powered Reporting",
    blurb:
      "Get insights on what users are asking, where there's missing content, and where Agents could use a hand.",
    imageAlt: "AI Powered Reporting",
    imageSrc:
      "https://inkeep.com/images/key-benefits/AI-powered-reporting-card-image.svg",
  },
  {
    id: "pii-removal",
    number: "03",
    title: "PII Removal & Data Controls",
    blurb:
      "Remove sensitive data from being processed and customize data retention periods.",
    imageAlt: "PII Removal & Data Controls",
    imageSrc:
      "https://inkeep.com/images/key-benefits/PII-removal-data-controls-card-image.svg",
  },
  {
    id: "auth-permissions",
    number: "04",
    title: "Authentication and Permissions",
    blurb:
      "Respect user-level permissions and use Credential Management to keep Agents scoped to what they need to do.",
    imageAlt: "Authentication and Permissions",
    imageSrc:
      "https://inkeep.com/images/key-benefits/authentication-permissions-card-image.svg",
  },
];

/** Accordion Row (no string refs; only useRef for measured content height) */
const BenefitRow = ({ benefit, expanded, onToggle }) => {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!contentRef.current) return;
    setHeight(expanded ? contentRef.current.scrollHeight : 0);
  }, [expanded]);

  useEffect(() => {
    const onResize = () => {
      if (expanded && contentRef.current) {
        setHeight(contentRef.current.scrollHeight);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [expanded]);

  return (
    <div className="w-full flex flex-col items-start gap-4 cursor-pointer">
      <button
        type="button"
        className="w-full flex items-center justify-between"
        aria-expanded={expanded}
        aria-controls={`${benefit.id}-content`}
        onClick={onToggle}
      >
        <div className="flex flex-col items-start text-left">
          <span className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase">
            {benefit.number}
          </span>
          <h3 className="text-primary-text font-neue-haas text-xl lg:text-3xl font-normal leading-[115%] tracking-[-0.217px] lg:tracking-[-0.3px]">
            {benefit.title}
          </h3>
        </div>

        <Image
          src="https://inkeep.com/icons/arrow-black-down.svg"
          alt=""
          width={24}
          height={24}
          className={`w-4 h-4 lg:w-6 lg:h-6 flex-shrink-0 transition-transform duration-300 ${
            expanded ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      <div
        id={`${benefit.id}-content`}
        ref={contentRef}
        style={{ height }}
        className="overflow-hidden w-full transition-[height] duration-300"
      >
        <p className="text-muted font-noto-serif text-sm lg:text-xl lg:leading-[125%] tracking-[-0.28px] lg:tracking-[-0.4px] pl-4 lg:pl-12">
          {benefit.blurb}
        </p>

        {/* Mobile image */}
        <div className="relative w-full h-[300px] mt-6 rounded-2xl overflow-hidden lg:hidden">
          <Image
            alt={benefit.imageAlt}
            src={benefit.imageSrc}
            fill
            className="object-contain"
            sizes="(max-width:1024px) 100vw, 0"
          />
        </div>
      </div>

      <div className="w-full h-px bg-primary-text" />
    </div>
  );
};

const KeyBenefitsSection = () => {
  // AOS init (SSR-safe; no string refs used anywhere)
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        offset: 40,
        once: true, // পুনঃরানে দেখতে চাইলে false
      });
    });
  }, []);

  // শুরুতে কিছুই খোলা না
  const [expandedIndex, setExpandedIndex] = useState(0);

  const active = useMemo(() => {
    if (expandedIndex < 0) return null;
    return BENEFITS[Math.min(expandedIndex, BENEFITS.length - 1)];
  }, [expandedIndex]);

  return (
    <section className="w-full px-4 sm:px-11 py-32 lg:pt-[200px] bg-gray-50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Mobile (accordion + image inside panel) */}
        <div className="flex flex-col lg:hidden">
          <div className="flex flex-col gap-5 text-left items-start mb-8">
            <span
              className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-left"
              data-aos="fade-up"
              data-aos-delay="0"
            >
              KEY BENEFITS
            </span>

            <div
              className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h2>
                <span className="inline md:block mr-1 md:mr-0">
                  Enterprise-grade tools
                </span>
                <span className="inline md:block">to build trust</span>
              </h2>
            </div>
          </div>

          <p
            className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px]"
            data-aos="fade-up"
            data-aos-delay="180"
          >
            Visit our{" "}
            <Link
              className="underline decoration-primary decoration-[1.25px] underline-offset-2 break-words"
              href="/security"
            >
              security center
            </Link>{" "}
            to learn more.
          </p>

          <div className="w-full flex flex-col items-start gap-8 mt-8">
            {BENEFITS.map((b, i) => (
              <div key={b.id} data-aos="fade-up" data-aos-delay={200 + i * 120}>
                <BenefitRow
                  benefit={b}
                  expanded={expandedIndex === i}
                  onToggle={() =>
                    setExpandedIndex((idx) => (idx === i ? -1 : i))
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop (always 50/50 split) */}
        <div className="hidden lg:flex flex-row items-start gap-10">
          {/* Left: 50% */}
          <div
            className="w-full lg:w-1/2 h-auto lg:h-[710px] flex flex-col items-start justify-between gap-[80px] lg:gap-10"
            data-aos="fade-right"
            data-aos-delay="0"
            data-aos-anchor-placement="top-bottom"
          >
            <div className="flex flex-col gap-5 text-left items-start">
              <span
                className="text-primary font-jet-brains text-base font-medium leading-[115%] tracking-[-0.96px] uppercase text-left"
                data-aos="fade-up"
                data-aos-delay="50"
              >
                SECURITY &amp; REPORTING
              </span>

              <div
                className="text-primary-text font-neue-haas text-[40px] md:text-[48px] lg:text-[64px] font-normal leading-[95%] tracking-[-0.64px] text-left max-w-[886px]"
                data-aos="fade-up"
                data-aos-delay="120"
              >
                <h2>
                  <span className="inline lg:block mr-1 lg:mr-0">
                    All the tools you need
                  </span>
                  <span className="inline lg:block">to build confidence</span>
                </h2>
              </div>
            </div>

            <p
              className="text-primary-text font-noto-serif text-xl font-light leading-[125%] tracking-[-0.4px]"
              data-aos="fade-up"
              data-aos-delay="180"
            >
              Visit our{" "}
              <Link
                className="underline decoration-primary decoration-[1.25px] underline-offset-2 break-words"
                href="/security"
              >
                security center
              </Link>{" "}
              to learn more.
            </p>

            <div className="w-full flex flex-col items-start gap-8">
              {BENEFITS.map((b, i) => (
                <div key={b.id} data-aos="fade-up" data-aos-delay={220 + i * 120}>
                  <BenefitRow
                    benefit={b}
                    expanded={expandedIndex === i}
                    onToggle={() =>
                      setExpandedIndex((idx) => (idx === i ? -1 : i))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: 50% — box always present; image fades in/out */}
          <div
            className="w-full lg:w-1/2"
            data-aos="fade-left"
            data-aos-delay="120"
            data-aos-anchor-placement="top-bottom"
          >
            <div className="relative w-full h-[400px] lg:h-[710px] flex items-center justify-center rounded-[54px] overflow-hidden">
              <div className="w-full h-full flex items-center justify-center p-8">
                {/* keep layout; hide image when none selected */}
                <Image
                  alt={active ? active.imageAlt : ""}
                  src={active ? active.imageSrc : "data:,"}
                  fill
                  className={`object-contain transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="50vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        {/* /Desktop */}
      </div>
    </section>
  );
};

export default KeyBenefitsSection;


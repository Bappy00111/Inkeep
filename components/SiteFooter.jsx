// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";

// const linkGroups = [
//   {
//     title: "Agent Platform",
//     links: [
//       { label: "No-Code Visual Builder", href: "/no-code-agent-visual-builder" },
//       { label: "Developer SDK", href: "/developers" },
//     ],
//     extra: [{ isDivider: true }],
//     tail: {
//       title: "Solutions",
//       links: [
//         { label: "Unified Search", href: "/unified-search" },
//         { label: "Enterprise Agents", href: "/enterprise" },
//       ],
//     },
//   },
//   {
//     title: "Use Cases",
//     links: [
//       { label: "B2B Customer Support", href: "/use-cases/b2b-customer-support" },
//       { label: "B2C Customer Service", href: "/use-cases/b2c-customer-service" },
//       { label: "Documentation Teams", href: "/use-cases/documentation-teams" },
//       { label: "Product Teams", href: "/use-cases/product-teams" },
//       { label: "Marketing", href: "/use-cases/marketing-teams" },
//       { label: "Sales", href: "/use-cases/sales" },
//     ],
//   },
//   {
//     title: "Resources",
//     links: [
//       { label: "Docs", href: "https://docs.inkeep.com/", external: true },
//       { label: "Integrations", href: "/integrations" },
//       { label: "Case Studies", href: "/case-studies" },
//       { label: "Comparisons", href: "/compare" },
//       { label: "Security", href: "/security" },
//       { label: "Blog", href: "/blog" },
//     ],
//   },
//   {
//     title: "Company",
//     links: [
//       { label: "Careers", href: "/careers" },
//       { label: "Privacy Policy", href: "/policies/privacy" },
//       { label: "Terms of Use", href: "/policies/terms-of-service" },
//       { label: "Open Source", href: "/open-source-vs-enterprise" },
//     ],
//   },
// ];

// const socials = [
//   { label: "LinkedIn", href: "https://www.linkedin.com/company/inkeep/" },
//   { label: "𝕏", href: "https://x.com/inkeep_ai" },
//   { label: "Slack", href: "https://join.slack.com/t/inkeep-ai/shared_invite/zt-3cqkl5cup-rcxpLMP0nrjOuJqycC7kiQ" },
//   { label: "GitHub", href: "https://github.com/inkeep/agents" },
// ];

// const SiteFooter = () => {
//   // Optional: show current SF time like the original
//   const [sfTime, setSfTime] = useState("");

//   useEffect(() => {
//     const fmt = () =>
//       new Intl.DateTimeFormat("en-US", {
//         hour: "numeric",
//         minute: "2-digit",
//         hour12: true,
//         timeZone: "America/Los_Angeles",
//       }).format(new Date());
//     setSfTime(fmt());
//     const id = setInterval(() => setSfTime(fmt()), 60_000);
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <footer className="relative w-full bg-background px-6 sm:px-11  pb-8 pt-28 bg-gray-50">
//       {/* Background gradient (fills the whole footer) */}
//       {/* <Image
//         alt="Background Gradient"
//         src="https://inkeep.com/_next/image?url=%2Fimages%2Fgradients%2Ffooter-gradient-blue.png&w=3840&q=75"
//         fill
//         className="z-0 object-cover"
//         sizes="100vw"
//         priority={false}
//       /> */}

//       <div className="relative max-w-[1440px] mx-auto z-10">
//         {/* Top block */}
//         <div className="mb-20">
//           <div className="flex flex-col lg:flex-row items-start justify-between gap-10 font-neue-haas">
//             {/* Desktop logo (left) */}
//             <div className="hidden lg:flex flex-col items-center">
//               <Link href="/" className="hover:opacity-80 transition-opacity duration-200">
//                 <Image
//                   alt="Inkeep Logo"
//                   src="https://inkeep.com/images/logos/logo-with-text-black.svg"
//                   width={156.3}
//                   height={24.4}
//                 />
//               </Link>
//             </div>

//             {/* Link columns */}
//             <div className="flex flex-col gap-10 lg:gap-1">
//               <div className="grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-row gap-8 lg:gap-[66px]">
//                 {linkGroups.map((group, idx) => (
//                   <div key={idx} className="flex flex-col items-start gap-1">
//                     <h3 className="text-primary-text text-xs font-semibold leading-[115%]">
//                       {group.title}
//                     </h3>
//                     {group.links.map((l, i) =>
//                       l.external ? (
//                         <a
//                           key={i}
//                           href={l.href}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
//                         >
//                           {l.label}
//                         </a>
//                       ) : (
//                         <Link
//                           key={i}
//                           href={l.href}
//                           className="text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
//                         >
//                           {l.label}
//                         </Link>
//                       )
//                     )}

//                     {/* Optional divider and nested tail group (to match your HTML) */}
//                     {group.extra?.some((e) => e.isDivider) && <div className="mt-3" />}

//                     {group.tail && (
//                       <>
//                         <h3 className="text-primary-text text-xs font-semibold leading-[115%]">
//                           {group.tail.title}
//                         </h3>
//                         {group.tail.links.map((l, i) => (
//                           <Link
//                             key={`tail-${i}`}
//                             href={l.href}
//                             className="text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
//                           >
//                             {l.label}
//                           </Link>
//                         ))}
//                       </>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Desktop right (copyright + socials) */}
//             <div className="hidden lg:flex flex-col items-end gap-6">
//               <span className="text-primary-text font-jet-brains text-[14px] font-medium leading-[115%]">
//                 © {new Date().getFullYear()} Inkeep
//               </span>

//               <div className="flex flex-col items-end gap-1.5">
//                 {socials.map((s) => (
//                   <a
//                     key={s.label}
//                     href={s.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex flex-row items-center gap-1 text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
//                   >
//                     {s.label}
//                     <Image alt="Arrow" src="https://inkeep.com/icons/arrow-black-up.svg" width={7} height={7} />
//                   </a>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom block */}
//         <div className="flex flex-col gap-5 font-neue-haas">
//           {/* Mobile logo */}
//           <Link href="/" className="block lg:hidden hover:opacity-80 transition-opacity duration-200">
//             <Image
//               alt="Inkeep Logo"
//               src="/images/logos/logo-with-text-black.svg"
//               width={156.3}
//               height={24.4}
//             />
//           </Link>

//           <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-4">
//             <div className="flex justify-start">
//               <p className="text-primary-text text-sm font-medium leading-[115%]">
//                 Inkeep. Build AI Agents you can trust.
//               </p>
//             </div>

//             <div className="hidden lg:flex justify-center">
//               <span className="text-primary-text text-sm font-medium leading-[115%]">
//                 San Francisco,&nbsp;{sfTime || "—"}
//               </span>
//             </div>

//             {/* Subscribe */}
//             <div className="w-full lg:w-auto lg:justify-end lg:flex">
//               <div className="w-full flex flex-col items-start lg:items-end lg:w-[360px] min-w-[260px]">
//                 <form
//                   className="w-full"
//                   onSubmit={(e) => {
//                     e.preventDefault();
//                     // hook up to your newsletter provider here
//                   }}
//                 >
//                   <div className="relative w-full flex items-center rounded h-12 hover:bg-primary/5 focus-within:bg-primary/10">
//                     <input
//                       type="email"
//                       placeholder="Enter your email"
//                       name="email"
//                       className="w-[50%] sm:w-[60%] md:w-full bg-transparent border-none outline-none pl-3 pr-28 text-primary-text font-neue-haas text-sm font-medium leading-[115%] placeholder:text-primary-text/60"
//                     />
//                     <button
//                       type="submit"
//                       className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded py-[13px] px-5 text-primary text-sm sm:text-base font-normal leading-[115%] tracking-normal bg-transparent border border-primary hover:bg-primary hover:text-white absolute right-0 whitespace-nowrap disabled:opacity-50 border-primary/30 hover:border-primary right-2 top-1/2 -translate-y-1/2 h-7 text-xs text-primary-text"
//                     >
//                       <span className="relative z-[1] whitespace-nowrap font-jet-brains">
//                         Subscribe
//                       </span>
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>

//           {/* Mobile socials row */}
//           <div className="flex lg:hidden flex-row items-center justify-between">
//             <div className="flex flex-row items-center gap-6">
//               {socials.map((s) => (
//                 <a
//                   key={s.label}
//                   href={s.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex flex-row items-center gap-1 text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
//                 >
//                   {s.label}
//                   <Image alt="Arrow" src="/icons/arrow-black-up.svg" width={7} height={7} />
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default SiteFooter;

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ✅ NEW: AOS
import AOS from "aos";
import "aos/dist/aos.css";

const linkGroups = [
  {
    title: "Agent Platform",
    links: [
      { label: "No-Code Visual Builder", href: "/no-code-agent-visual-builder" },
      { label: "Developer SDK", href: "/developers" },
    ],
    extra: [{ isDivider: true }],
    tail: {
      title: "Solutions",
      links: [
        { label: "Unified Search", href: "/unified-search" },
        { label: "Enterprise Agents", href: "/enterprise" },
      ],
    },
  },
  {
    title: "Use Cases",
    links: [
      { label: "B2B Customer Support", href: "/use-cases/b2b-customer-support" },
      { label: "B2C Customer Service", href: "/use-cases/b2c-customer-service" },
      { label: "Documentation Teams", href: "/use-cases/documentation-teams" },
      { label: "Product Teams", href: "/use-cases/product-teams" },
      { label: "Marketing", href: "/use-cases/marketing-teams" },
      { label: "Sales", href: "/use-cases/sales" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "https://docs.inkeep.com/", external: true },
      { label: "Integrations", href: "/integrations" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Comparisons", href: "/compare" },
      { label: "Security", href: "/security" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Privacy Policy", href: "/policies/privacy" },
      { label: "Terms of Use", href: "/policies/terms-of-service" },
      { label: "Open Source", href: "/open-source-vs-enterprise" },
    ],
  },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/inkeep/" },
  { label: "𝕏", href: "https://x.com/inkeep_ai" },
  { label: "Slack", href: "https://join.slack.com/t/inkeep-ai/shared_invite/zt-3cqkl5cup-rcxpLMP0nrjOuJqycC7kiQ" },
  { label: "GitHub", href: "https://github.com/inkeep/agents" },
];

const SiteFooter = () => {
  const [sfTime, setSfTime] = useState("");

  useEffect(() => {
    // ✅ Init AOS once on mount
    AOS.init({
      duration: 700,
      easing: "ease-out-quart",
      once: true,
      offset: 40,
      // Respect reduced motion
      disable: () =>
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    // Keep AOS fresh if content shifts
    const onResize = () => AOS.refresh();
    window.addEventListener("resize", onResize);

    // SF clock
    const fmt = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "America/Los_Angeles",
      }).format(new Date());
    setSfTime(fmt());
    const id = setInterval(() => setSfTime(fmt()), 60_000);

    return () => {
      window.removeEventListener("resize", onResize);
      clearInterval(id);
    };
  }, []);

  return (
    <footer
      className="relative w-full bg-background px-6 sm:px-11 pb-8 pt-28 bg-gray-50"
      data-aos="fade-up"
      data-aos-offset="80"
    >
      <div className="relative max-w-[1440px] mx-auto z-10">
        {/* Top block */}
        <div className="mb-20" data-aos="fade-up" data-aos-delay="50">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 font-neue-haas">
            {/* Desktop logo (left) */}
            <div
              className="hidden lg:flex flex-col items-center"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <Link href="/" className="hover:opacity-80 transition-opacity duration-200">
                <Image
                  alt="Inkeep Logo"
                  src="https://inkeep.com/images/logos/logo-with-text-black.svg"
                  width={156.3}
                  height={24.4}
                />
              </Link>
            </div>

            {/* Link columns */}
            <div className="flex flex-col gap-10 lg:gap-1">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-row gap-8 lg:gap-[66px]">
                {linkGroups.map((group, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-start gap-1"
                    data-aos="fade-up"
                    data-aos-delay={150 + idx * 80} // ✅ stagger
                  >
                    <h3 className="text-primary-text text-xs font-semibold leading-[115%]">
                      {group.title}
                    </h3>

                    {group.links.map((l, i) =>
                      l.external ? (
                        <a
                          key={i}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
                          data-aos="fade-right"
                          data-aos-delay={220 + i * 40}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          key={i}
                          href={l.href}
                          className="text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
                          data-aos="fade-right"
                          data-aos-delay={220 + i * 40}
                        >
                          {l.label}
                        </Link>
                      )
                    )}

                    {group.extra?.some((e) => e.isDivider) && <div className="mt-3" />}

                    {group.tail && (
                      <>
                        <h3
                          className="text-primary-text text-xs font-semibold leading-[115%]"
                          data-aos="fade-up"
                          data-aos-delay="220"
                        >
                          {group.tail.title}
                        </h3>
                        {group.tail.links.map((l, i) => (
                          <Link
                            key={`tail-${i}`}
                            href={l.href}
                            className="text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
                            data-aos="fade-right"
                            data-aos-delay={240 + i * 40}
                          >
                            {l.label}
                          </Link>
                        ))}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop right (copyright + socials) */}
            <div
              className="hidden lg:flex flex-col items-end gap-6"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <span className="text-primary-text font-jet-brains text-[14px] font-medium leading-[115%]">
                © {new Date().getFullYear()} Inkeep
              </span>

              <div className="flex flex-col items-end gap-1.5">
                {socials.map((s, i) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-row items-center gap-1 text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
                    data-aos="fade-left"
                    data-aos-delay={240 + i * 60}
                  >
                    {s.label}
                    <Image alt="Arrow" src="https://inkeep.com/icons/arrow-black-up.svg" width={7} height={7} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom block */}
        <div className="flex flex-col gap-5 font-neue-haas" data-aos="fade-up" data-aos-delay="120">
          {/* Mobile logo */}
          <Link
            href="/"
            className="block lg:hidden hover:opacity-80 transition-opacity duration-200"
            data-aos="zoom-in"
            data-aos-delay="140"
          >
            <Image
              alt="Inkeep Logo"
              src="/images/logos/logo-with-text-black.svg"
              width={156.3}
              height={24.4}
            />
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-4">
            <div className="flex justify-start" data-aos="fade-up" data-aos-delay="180">
              <p className="text-primary-text text-sm font-medium leading-[115%]">
                Inkeep. Build AI Agents you can trust.
              </p>
            </div>

            <div className="hidden lg:flex justify-center" data-aos="fade" data-aos-delay="220">
              <span className="text-primary-text text-sm font-medium leading-[115%]">
                San Francisco,&nbsp;{sfTime || "—"}
              </span>
            </div>

            {/* Subscribe */}
            <div className="w-full lg:w-auto lg:justify-end lg:flex" data-aos="fade-left" data-aos-delay="260">
              <div className="w-full flex flex-col items-start lg:items-end lg:w-[360px] min-w-[260px]">
                <form
                  className="w-full"
                  onSubmit={(e) => {
                    e.preventDefault();
                    // hook up to your newsletter provider here
                  }}
                >
                  <div className="relative w-full flex items-center rounded h-12 hover:bg-primary/5 focus-within:bg-primary/10">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      name="email"
                      className="w-[50%] sm:w-[60%] md:w-full bg-transparent border-none outline-none pl-3 pr-28 text-primary-text font-neue-haas text-sm font-medium leading-[115%] placeholder:text-primary-text/60"
                    />
                    <button
                      type="submit"
                      className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded py-[13px] px-5 text-primary text-sm sm:text-base font-normal leading-[115%] tracking-normal bg-transparent border border-primary hover:bg-primary hover:text-white absolute right-2 top-1/2 -translate-y-1/2 h-7 text-xs text-primary-text border-primary/30 hover:border-primary"
                      data-aos="zoom-in"
                      data-aos-delay="320"
                    >
                      <span className="relative z-[1] whitespace-nowrap font-jet-brains">
                        Subscribe
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Mobile socials row */}
          <div className="flex lg:hidden flex-row items-center justify-between" data-aos="fade-up" data-aos-delay="220">
            <div className="flex flex-row items-center gap-6">
              {socials.map((s, i) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-row items-center gap-1 text-primary-text text-xs font-medium leading-[115%] hover:opacity-70 transition-opacity duration-200"
                  data-aos="fade-up"
                  data-aos-delay={240 + i * 60}
                >
                  {s.label}
                  <Image alt="Arrow" src="/icons/arrow-black-up.svg" width={7} height={7} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;


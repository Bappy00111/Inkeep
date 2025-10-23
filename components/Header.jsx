"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IoIosMenu, IoMdClose } from "react-icons/io"; // <-- added IoMdClose

const ChevronIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-chevron-down"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Dot = () => (
  <span className="w-2 h-2 aspect-square rounded-[5px] border-[1.5px] border-primary-text flex-shrink-0 group-hover:bg-primary group-hover:border-primary" />
);

const NavItem = ({ label, href = "#" }) => (
  <div className="relative">
    <Link
      href={href}
      className="flex items-center gap-2 text-primary-text font-jet-brains text-sm font-light leading-normal tracking-[-0.28px] uppercase transition-colors duration-200 group hover:text-primary"
    >
      <Dot />
      {label}
      <div>
        <ChevronIcon />
      </div>
    </Link>
  </div>
);

const Header = () => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navItems = [
    { label: "Product", href: "/product" },
    { label: "USE CASES", href: "/use-cases" },
    { label: "RESOURCES", href: "/resources" },
    { label: "COMPANY", href: "/company" },
  ];

  const toggleMobile = () => setMobileOpen((v) => !v);

  return (
    <header className="fixed top-0 w-full font-jet-brains z-50 transition-all duration-300 px-4 sm:px-11 pt-8">
      <div className="max-w-[1440px] mx-auto h-[61.5px] flex items-center justify-between py-2 gap-[10px] rounded-[80px] transition-all duration-300 backdrop-blur-[10px] pr-2 pl-2 lg:pl-[30px] bg-white/80 shadow-md border">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="hover:opacity-80 transition-opacity duration-200">
            <Image
              alt="Inkeep Logo"
              src="https://inkeep.com/images/logos/logo-with-text-black.svg"
              width={135}
              height={32}
              className="object-contain"
              priority
            />
          </Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-14">
          {navItems.map((item) => (
            <NavItem key={item.label} label={item.label} href={item.href} />
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-5 lg:gap-6">
          <Link
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 text-primary-text/75 hover:text-primary-text transition-all duration-200 group"
            href="https://go.inkeep.com/dev_cta"
          >
            <Image
              alt="GitHub"
              src="https://inkeep.com/images/developers/github-logo.svg"
              width={24}
              height={24}
              className="flex-shrink-0 opacity-75 group-hover:opacity-100 transition-opacity duration-200"
            />
            <span className="hidden xl:block font-jet-brains text-sm font-normal leading-[115%] tracking-[-0.64px] whitespace-nowrap">
              Open Source
            </span>
          </Link>

          <Link
            className="flex items-center gap-2 transition-all duration-200 ease-in-out outline-none disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer rounded-full h-12 px-4 bg-[#3784ff] text-white text-xs sm:text-base font-medium leading-[115%] tracking-[-0.96px] uppercase hover:shadow-lg hover:-translate-y-0.5 pr-3 hidden lg:flex h-[45px]"
            href="/demo"
          >
            <span className="relative z-[1] whitespace-nowrap font-jet-brains">Get a demo</span>
            <div className="ml-auto w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
              <Image alt="Arrow" src="https://inkeep.com/icons/arrow-black.svg" width={16} height={16} className="text-primary-text" />
            </div>
          </Link>

          {/* Mobile menu button (right side) */}
          <button
            className="lg:hidden p-2 relative z-50 rounded-full border border-black/10 bg-white/70 backdrop-blur hover:bg-white"
            aria-label={mobileOpen ? "Close mobile menu" : "Open mobile menu"}
            aria-expanded={mobileOpen}
            onClick={toggleMobile}
          >
            {mobileOpen ? (
              <IoMdClose className="h-8 w-8 text-black" />
            ) : (
              <IoIosMenu className="h-8 w-8 text-black" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 mx-auto max-w-[1440px] rounded-3xl bg-white/90 backdrop-blur-[10px] shadow-[5px_6px_18px_0_rgba(157,194,255,0.20)] p-4">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-primary-text uppercase text-sm tracking-[-0.28px] py-2"
              >
                <span className="w-2 h-2 rounded-[5px] border-[1.5px] border-primary-text" />
                {item.label}
              </Link>
            ))}
            <Link
              href="/demo"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full h-[45px] px-4 text-white text-sm font-medium uppercase bg-[#3784ff] hover:opacity-90"
            >
              Get a demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";

const navLinks = [
  { label: "WHO WE SERVE", href: "#who-we-serve", tracking: "1.4px" },
  { label: "APPROACH", href: "#approach", tracking: "1.4px" },
  { label: "PROGRAMS", href: "#programs", tracking: "1.4px" },
  { label: "FOUR PILLARS", href: "#four-pillars", tracking: "1.4px" },
  { label: "TEAM", href: "#team", tracking: "1.4px" },
  { label: "FAQ", href: "#faq", tracking: "0.7px" },
];

// Figma asset URLs from node 15:3322
const logoIcon = "https://www.figma.com/api/mcp/asset/76dc62e9-9128-46ea-80b3-5ceab542024a";
const logoText = "https://www.figma.com/api/mcp/asset/bcd93fb0-aa8c-40cc-b894-e3fd9cb00abd";

export default function NavBar() {
  return (
    <nav className="bg-[#121212] h-[80px] w-full overflow-hidden relative flex items-center justify-between px-12">
      {/* Logo */}
      <Link
        href="/"
        className="relative overflow-hidden"
        style={{
          width: "188px",
          height: "40.627px",
        }}
      >
        {/* Logo Icon */}
        <div
          className="absolute"
          style={{
            left: "0.8px",
            top: 0,
            width: "39.831px",
            height: "40.627px",
          }}
        >
          <img
            src={logoIcon}
            alt="The Maximum Life Logo"
            className="block max-w-none w-full h-full"
          />
        </div>
        {/* Logo Text */}
        <div
          className="absolute"
          style={{
            top: "35.71%",
            right: "0",
            bottom: "30.4%",
            left: "27.07%",
          }}
        >
          <img
            src={logoText}
            alt="The Maximum Life"
            className="block max-w-none w-full h-full"
          />
        </div>
      </Link>

      {/* Navigation Links - aligned right */}
      <div
        className="flex items-center gap-8 text-[#f7d892] pr-4"
        style={{
          fontFamily: "'Acumin Variable', 'Helvetica Neue', Arial, sans-serif",
          fontStretch: "extra-condensed",
          fontWeight: 500,
          fontSize: "14px",
          lineHeight: "normal",
        }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="relative shrink-0 hover:opacity-80 transition-opacity"
            style={{ letterSpacing: link.tracking }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

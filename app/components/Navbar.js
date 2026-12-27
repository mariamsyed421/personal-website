"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

export default function Navbar() {
  const pathname = usePathname();

  const NavLink = ({ href, children }) => {
    const active = pathname === href;
    return (
      <Link href={href} className="relative pb-1 hover:opacity-70 transition-opacity">
        {children}
        {active && (
          <motion.span
            layoutId="underline"
            className="absolute left-0 bottom-0 h-0.5 w-full bg-[#e0688a]"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
      </Link>
    );
  };

  return (
    <nav className="w-full flex justify-end items-center max-w-4xl mx-auto px-6 py-6">
      <div className="flex gap-6">
        <NavLink href="/">About</NavLink>
        <NavLink href="/projects">Projects</NavLink>
        <NavLink href="/experience">Experience</NavLink>
      </div>
    </nav>
  );
}
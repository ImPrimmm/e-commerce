import Link from "next/link";
import React from "react";
import Image from "next/image";
import Navlink from "@/components/navbar/navlink";

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-20">
      <nav
        className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between py-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/asset/logo.png"
            alt="Website Logo"
            width={100}
            height={48}
            priority
          />
        </Link>

        {/* Navigation Links */}
        <Navlink />
      </nav>
    </header>
  );
};

export default Navbar;

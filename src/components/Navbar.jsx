"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-tight text-blue-600">
            Tech
        </h1>


        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          <li  className="hover:text-blue-600 cursor-pointer"><Link href="/">Home</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link href="/services">Services</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link href="/projects">Projects</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link href="/contact">Contact</Link></li>
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Get in Touch
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-6 space-y-4">
          <p className="hover:text-blue-600 cursor-pointer"><Link href="/">Home</Link></p>
          <p className="hover:text-blue-600 cursor-pointer"><Link href="/services">Services</Link></p>
          <p className="hover:text-blue-600 cursor-pointer"><Link href="/projects">Projects</Link></p>
          <p className="hover:text-blue-600 cursor-pointer"><Link href="/contact">Contact</Link></p>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Get in Touch
          </button>
        </div>
      )}
    </nav>
  );
}

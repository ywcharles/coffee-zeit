"use client";

import Link from "next/link";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/nav";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between py-4 px-6 md:px-20 bg-background text-primary font-semibold">
        <Link
          href="/"
          className="font-header relative h-16 aspect-square rounded-full"
          onClick={closeMenu}
        >
          <Image src="/logo.jpeg" fill alt="Arterial Coffee Logo" className="object-cover rounded-full"/>
          
        </Link>

        <div className="hidden md:flex space-x-8 font-header uppercase">
          {navLinks.map((button) => (
            <Link key={button.name} href={button.href}>
              {button.name}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden text-secondary z-50"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 w-full h-screen bg-background z-40 flex flex-col items-start justify-center px-8 text-start gap-10 text-2xl font-header uppercase md:hidden"
          >
            {navLinks.map((button) => (
              <Link
                key={button.name}
                href={button.href}
                onClick={closeMenu}
              >
                {button.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
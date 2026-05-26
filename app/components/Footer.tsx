"use client";

import Link from "next/link";
import React from "react";
import { navLinks } from "../data/nav";
import { socialLinks } from "../data/socials";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="w-full bg-background px-6 md:px-20 py-6">
      <div className="mt-10 pt-6 border-t border-black/10 text-center text-sm text-black/50">
        © {new Date().getFullYear()} Arterial Coffee. All rights reserved. Made by{" "}
        <a
          href="https://www.charlesyuwu.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          YUWU Web Development
        </a>
      </div>
    </footer>
  );
};

export default Footer;
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 flex justify-evenly items-center py-7 px-5 transition-all 
        ${
          isScrolled
            ? "bg-neutral-900/50 backdrop-blur-[1px]"
            : "bg-neutral-900/50 backdrop-blur-none"
        }
      `}
    >
      <div className="w-1/3 flex pl-5 z-20">
        <Link href="/">
          <p className="text-3xl select-none font-bold hover:cursor-pointer">
            NewLifeForm
          </p>
        </Link>
      </div>
      <ul className="flex w-1/3 justify-around z-20 font-bold text-xl">
        <Link href="/">
          <li>Inicio</li>
        </Link>
        <Link href="/blog">
          <li>Blog</li>
        </Link>
        <Link href="/about">
          <li>About</li>
        </Link>
      </ul>
      <form className="flex w-1/3 justify-center pr-20 pl-20 z-20">
        <input
          className="border outline-none rounded w-full px-2"
          type="search"
          name="search"
          id="search"
        />
      </form>
    </header>
  );
}

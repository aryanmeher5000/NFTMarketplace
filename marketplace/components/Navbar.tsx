"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import useGetCurrentTheme from "@/hooks/useGetCurrentTheme";
import logo from "@/public/artOceanLogo.svg";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
import { MdOutlineSell } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import { useAccount } from "wagmi";

export default function Navbar() {
  const { push } = useRouter();
  const { address } = useAccount();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNavbar(currentScrollY <= lastScrollY || currentScrollY <= 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const NAV_LINKS = [
    { name: "Dashboard", href: `/dashboard/${address ?? "0x"}`, searchParam: "?queryType=activeListing" },
    { name: "Listings", href: "/listing", searchParam: "?page=1" },
    { name: "Auctions", href: "/auction", searchParam: "?page=1" },
    { name: "Activity", href: "/activity", searchParam: "" },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full h-16 transition-transform duration-300 
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}
        flex items-center justify-between gap-4 p-4 bg-transparent/10 border-b-2 border-border backdrop-blur-sm`}
    >
      {/* Mobile Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger className="md:hidden p-2 bg-card rounded-lg">
          <RxHamburgerMenu />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-screen mt-3 rounded-none">
          {NAV_LINKS.map(({ name, href, searchParam }) => (
            <DropdownMenuItem
              key={name}
              onClick={() => push(`${href}${searchParam}`)}
              className="p-4 border-b border-border"
            >
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Logo */}
      <div className="flex items-center space-x-2 cursor-pointer hover:opacity-90" onClick={() => push("/")}>
        <Image src={logo} alt="ArtOcean" className="size-10 md:size-12 rounded-full" />
        <span className="text-xl md:text-2xl font-bold">ArtOcean</span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-8">
        {NAV_LINKS.map(({ name, href, searchParam }) => (
          <Link
            key={name}
            href={`${href}${searchParam}`}
            className="text-secondary-foreground opacity-85 hover:opacity-100 font-semibold"
          >
            {name}
          </Link>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 items-center">
        <Link href="/create" className="p-2 bg-card rounded-lg hover:opacity-80">
          <MdOutlineSell />
        </Link>

        <ThemeToggle />

        <ConnectButton label="Connect" chainStatus="none" accountStatus="avatar" />
      </div>
    </nav>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useGetCurrentTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 bg-card rounded-lg hover:opacity-80"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-indigo-500" />}
    </button>
  );
}

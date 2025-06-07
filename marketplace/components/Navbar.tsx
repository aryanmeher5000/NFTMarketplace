"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import useGetCurrentTheme from "@/hooks/useGetCurrentTheme";
import logo from "@/public/artOceanLogo.svg";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
import { GiFlatHammer } from "react-icons/gi";
import { IoMdAdd } from "react-icons/io";
import { LuScrollText, LuSquareActivity } from "react-icons/lu";
import { MdDashboard } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import ConnectionStatus from "./ConnectionStatus";

export default function Navbar() {
  const { push } = useRouter();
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
    {
      name: "Dashboard",
      href: "/dashboard",
      searchParam: "?queryType=activeListings",
      Icon: MdDashboard,
    },
    { name: "Listings", href: "/listing", searchParam: "?page=1", Icon: LuScrollText },
    { name: "Auctions", href: "/auction", searchParam: "?page=1", Icon: GiFlatHammer },
    { name: "Activity", href: "/activity", searchParam: "?queryType=listing", Icon: LuSquareActivity },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full h-16 transition-transform duration-300 
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}
        flex items-center justify-between gap-4 p-2 md:p-4 bg-transparent/10 border-b-2 border-border backdrop-blur-sm`}
    >
      {/* Mobile Menu */}
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger className="md:hidden text-sm p-2 bg-card rounded-lg">
            <RxHamburgerMenu />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-screen mt-3 rounded-none">
            {NAV_LINKS.map(({ name, href, searchParam, Icon }) => (
              <DropdownMenuItem
                key={name}
                onClick={() => push(`${href}${searchParam}`)}
                className="p-4 border-b border-border"
              >
                <Icon /> {name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Logo */}
        <div className="flex items-center space-x-2 cursor-pointer hover:opacity-90" onClick={() => push("/")}>
          <Image src={logo} alt="ArtOcean" className="size-9 md:size-12 rounded-full" />
          <span className="text-xl md:text-2xl font-bold">ArtOcean</span>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-8 mt-1">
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
          <IoMdAdd />
        </Link>

        <ThemeToggle />

        <ConnectionStatus />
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

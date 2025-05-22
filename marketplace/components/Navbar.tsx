"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useGetCurrentTheme from "@/hooks/useGetCurrentTheme";
import logo from "@/public/artOceanLogo.svg";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { FaMoon, FaPlus, FaSun } from "react-icons/fa6";
import { LuScrollText } from "react-icons/lu";
import { MdOutlineSell } from "react-icons/md";
import { RiAuctionLine, RiDashboard2Line } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";
import { useAccount } from "wagmi";

const NAV_OPTIONS: { name: string; href: string; Icon: FC }[] = [
  { name: "Dashboard", href: "/dashboard", Icon: RiDashboard2Line },
  { name: "Listings", href: "/listing?page=1", Icon: LuScrollText },
  { name: "Auctions", href: "/auction?page=1", Icon: RiAuctionLine },
  { name: "Activity", href: "/activity", Icon: RiAuctionLine },
  { name: "Create", href: "/create", Icon: FaPlus },
];

const Navbar: FC = () => {
  const { push } = useRouter();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 50) setShowNavbar(false);
      else setShowNavbar(true);

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`fixed top-0 z-50 w-full h-[65px] transition-transform duration-300 
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}
        flex items-center justify-between gap-2 p-2 bg-transparent/10 border-b-2 border-border backdrop-blur-sm`}
    >
      <MobileNavigation />
      <div
        className="flex items-center space-x-2 cursor-pointer hover:opacity-90 transition-opacity"
        onClick={() => push("/")}
      >
        <Image src={logo} alt="ArtOcean Logo" className="size-10 md:size-12 rounded-full" />
        <p className="text-xl md:text-2xl font-bold">ArtOcean</p>
      </div>
      <DesktopNavigation />
      <div className="flex gap-2 items-center">
        <SellButton />

        <DarkLightMode />

        <ConnectionButton />
      </div>
    </div>
  );
};

function DesktopNavigation() {
  const { address } = useAccount();

  return (
    <div className="hidden md:flex gap-8">
      {NAV_OPTIONS.map(
        ({ name, href }) =>
          name !== "Create" && (
            <Link
              className="text-secondary-foreground opacity-85 hover:opacity-100 transition-opacity font-semibold"
              href={href === "/dashboard" ? `/dashboard/${address}?queryType=activeListings` : href}
              key={name}
            >
              {name}
            </Link>
          )
      )}
    </div>
  );
}

function MobileNavigation() {
  const { push } = useRouter();
  const { address } = useAccount();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="text-lg font-bold md:hidden p-2 bg-card rounded-lg transition-colors">
          <RxHamburgerMenu />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-screen h-full mt-[11px] rounded-none">
        <DropdownMenuGroup className="space-y-2">
          {NAV_OPTIONS.map(({ name, href, Icon }) => (
            <DropdownMenuItem
              key={name}
              onClick={() => push(href === "/dashboard" ? `/dashboard/${address}?queryType=activeListings` : href)}
              className="p-4 border-b-2 border-border rounded-none flex items-center ml-2 gap-4 font-bold"
            >
              {<Icon />}
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DarkLightMode() {
  const [currTheme, setCurrTheme] = useGetCurrentTheme();

  const toggleTheme = () => {
    const newTheme = currTheme === "dark" ? "light" : "dark";
    setCurrTheme(newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 bg-card rounded-lg text-card-foreground hover:opacity-80 transition"
      aria-label="Toggle dark mode"
    >
      {currTheme === "dark" ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-indigo-500" />}
    </button>
  );
}

function SellButton() {
  return (
    <Link className="p-2 bg-card rounded-lg text-card-foreground hover:opacity-80 transition" href="/create">
      <MdOutlineSell />
    </Link>
  );
}

function ConnectionButton() {
  return (
    <div>
      <ConnectButton label="Add" chainStatus="none" accountStatus="avatar" />
    </div>
  );
}

export default Navbar;

"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useGetCurrentTheme from "@/hooks/useGetCurrentTheme";
import logo from "@/public/ocean-svgrepo-com.svg";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { FaMoon, FaPlus, FaSun } from "react-icons/fa6";
import { LuScrollText } from "react-icons/lu";
import { MdOutlineSell } from "react-icons/md";
import { RiAuctionLine, RiDashboard2Line } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";

const NAV_OPTIONS: { name: string; href: string; Icon: FC }[] = [
  { name: "Dashboard", href: "/dashboard", Icon: RiDashboard2Line },
  { name: "Listings", href: "/listing", Icon: LuScrollText },
  { name: "Auctions", href: "/auction", Icon: RiAuctionLine },
  { name: "Activity", href: "/activity", Icon: RiAuctionLine },
  { name: "Create", href: "/create", Icon: FaPlus },
];

const Navbar: FC = () => {
  const { push } = useRouter();

  return (
    <div className="flex items-center justify-between gap-2 p-2 bg-transparent/10 border-b-2 border-border fixed top-0 backdrop-blur-sm z-50 w-full h-[65px]">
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
  return (
    <div className="hidden md:flex gap-8">
      {NAV_OPTIONS.map(
        ({ name, href }) =>
          name !== "Create" && (
            <Link
              className="text-secondary-foreground opacity-85 hover:opacity-100 transition-opacity font-semibold"
              href={href}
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
              onClick={() => push(href)}
              className="p-4 border-b-2 border-border rounded-none flex text-xl items-center ml-2 gap-4"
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
    setCurrTheme(newTheme); // updates state and class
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
      <ConnectButton label="Add" chainStatus="none" accountStatus={{ smallScreen: "avatar", largeScreen: "avatar" }} />
    </div>
  );
}

export default Navbar;

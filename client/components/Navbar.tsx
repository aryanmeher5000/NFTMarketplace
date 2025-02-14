"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@/public/ocean-svgrepo-com.svg";
import useWallet from "@/useWallet";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FC } from "react";
import { AiOutlineDisconnect } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";
import { IoWalletOutline } from "react-icons/io5";
import { LuScrollText } from "react-icons/lu";
import { PiPlugsConnected } from "react-icons/pi";
import { RiAuctionLine, RiDashboard2Line } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";
import WalletStatus from "./WalletStatus";

interface NavOption {
  name: string;
  href: string;
  Icon?: FC;
}

interface IconButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

const NAV_OPTIONS: NavOption[] = [
  { name: "Dashboard", href: "dashboard", Icon: RiDashboard2Line },
  { name: "Listings", href: "listings", Icon: LuScrollText },
  { name: "Auctions", href: "auctions", Icon: RiAuctionLine },
];

const IconButton: FC<IconButtonProps> = ({ children, onClick, className = "" }) => (
  <div
    className={`text-xl md:text-2xl cursor-pointer p-2 bg-card hover:bg-secondary rounded-full transition-colors ${className}`}
    onClick={onClick}
  >
    {children}
  </div>
);

const CreateOptions: FC = () => {
  const { push } = useRouter();

  return (
    <IconButton onClick={() => push("/create")}>
      <FaPlus />
    </IconButton>
  );
};

const MobileMenu: FC = () => {
  const { push } = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="text-xl md:hidden p-2 bg-card rounded-lg hover:bg-secondary transition-colors">
          <RxHamburgerMenu />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuGroup>
          {NAV_OPTIONS.map(({ name, href, Icon }) => (
            <DropdownMenuItem key={name} onClick={() => push(href)}>
              {Icon && <Icon />}
              {name}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem onClick={() => push("balances")}>
            <IoWalletOutline />
            Balances
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const Navbar: FC = () => {
  const { address } = useWallet();
  const { push } = useRouter();

  const params = usePathname();
  console.log(params);

  return (
    <nav className="bg-transparent p-2 flex items-center justify-between border-b-2 border-border sticky top-0 backdrop-blur-sm z-50">
      <div
        className="flex items-center space-x-2 cursor-pointer hover:opacity-90 transition-opacity"
        onClick={() => push("/")}
      >
        <Image src={logo} alt="ArtOcean Logo" className="size-12 rounded-full" />
        <p className="text-2xl font-bold">ArtOcean</p>
      </div>

      <div className="hidden md:flex gap-8 font-semibold">
        {NAV_OPTIONS.map(({ name, href }) => (
          <Link
            className={`opacity-85 hover:opacity-100 transition-opacity ${params === `/${href}` && "opacity-100"}`}
            href={`/${href}`}
            key={name}
          >
            {name}
          </Link>
        ))}
      </div>

      <div className="flex gap-4 items-center">
        <CreateOptions />
        <IconButton className="hidden md:inline" onClick={() => push("balances")}>
          <IoWalletOutline />
        </IconButton>
        <WalletStatus trigger={<IconButton>{address ? <PiPlugsConnected /> : <AiOutlineDisconnect />}</IconButton>} />
        <MobileMenu />
      </div>
    </nav>
  );
};

export default Navbar;

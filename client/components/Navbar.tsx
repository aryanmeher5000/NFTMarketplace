"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AiOutlineDisconnect } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";
import { IoWalletOutline } from "react-icons/io5";
import { LuScrollText } from "react-icons/lu";
import { PiPlugsConnected } from "react-icons/pi";
import { RiAuctionLine, RiNftLine } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";
import { RiDashboard2Line } from "react-icons/ri";
import ReusableDialogBox from "./ReusableDialogBox";
import WalletStatus from "./WalletStatus";
import useWallet from "@/useWallet";
import logo from "@/public/ocean-svgrepo-com.svg";

interface NavOption {
  name: string;
  href: string;
  Icon?: FC;
}

interface ActionItem {
  Icon: FC;
  text: string;
  linkTo: string;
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

const CREATE_ACTIONS: ActionItem[] = [
  { Icon: LuScrollText, text: "List NFT", linkTo: "create" },
  { Icon: RiAuctionLine, text: "Auction NFT", linkTo: "create" },
  { Icon: RiNftLine, text: "Mint NFT", linkTo: "mint" },
];

const IconButton: FC<IconButtonProps> = ({ children, onClick, className = "" }) => (
  <div
    className={`text-xl md:text-2xl cursor-pointer p-2 bg-card hover:bg-secondary rounded-full transition-colors ${className}`}
    onClick={onClick}
  >
    {children}
  </div>
);

const ActionCard: FC<ActionItem> = ({ Icon, text, linkTo }) => {
  const { push } = useRouter();

  return (
    <div
      className="flex flex-col items-center gap-4 bg-card p-4 rounded-lg hover:bg-secondary cursor-pointer transition-colors"
      onClick={() => push(linkTo)}
    >
      <div className="text-4xl">
        <Icon />
      </div>
      <p className="font-semibold text-lg">{text}</p>
    </div>
  );
};

const CreateOptions: FC = () => (
  <ReusableDialogBox
    title=""
    DialogTriggerButton={
      <IconButton>
        <FaPlus />
      </IconButton>
    }
    Component={
      <div className="flex flex-col justify-evenly text-foreground gap-4 text-center">
        {CREATE_ACTIONS.map((action) => (
          <ActionCard key={action.text} {...action} />
        ))}
      </div>
    }
  />
);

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
          <Link className="hover:opacity-85 transition-opacity" href={href} key={name}>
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

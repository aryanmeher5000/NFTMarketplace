"use client";
import logo from "@/public/ocean-svgrepo-com.svg";
import useWallet from "@/useWallet";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineDisconnect } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";
import { IoWalletOutline } from "react-icons/io5";
import { LuScrollText } from "react-icons/lu";
import { PiPlugsConnected } from "react-icons/pi";
import { RiAuctionLine, RiNftLine } from "react-icons/ri";
import ReusableDialogBox from "./ReusableDialogBox";
import WalletStatus from "./WalletStatus";

const Navbar = () => {
  const options = [
    {
      name: "Listings",
      href: "listings",
    },
    {
      name: "Auctions",
      href: "auctions",
    },
  ];

  const { address } = useWallet();

  return (
    <nav className="bg-transparent p-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <Image src={logo} alt="Website Logo" className="size-12 rounded-full" />
        <p className="text-2xl font-bold">ArtOcean</p>
      </div>

      <div className="flex space-x-4 font-semibold">
        {options.map((opt) => (
          <Link className="cursor-pointer hover:opacity-85" href={opt.href} key={opt.name}>
            {opt.name}
          </Link>
        ))}
      </div>

      <div className="flex gap-4 items-center">
        <CreateOptions />

        <NavToWallet />

        <WalletStatus
          trigger={
            <div className="text-2xl cursor-pointer p-2 bg-card hover:bg-secondary rounded-full">
              {address ? <PiPlugsConnected /> : <AiOutlineDisconnect />}
            </div>
          }
        />
      </div>
    </nav>
  );
};

function CreateOptions() {
  return (
    <ReusableDialogBox
      title="You can"
      DialogTriggerButton={
        <div className="text-2xl cursor-pointer p-2 bg-card hover:bg-secondary rounded-full">
          <FaPlus />
        </div>
      }
      Component={
        <div className="flex justify-evenly text-foreground mt-4 flex-1 gap-2 text-center">
          <div className="flex flex-col items-center gap-4 bg-card p-4 rounded-lg hover:bg-secondary cursor-pointer">
            <p className="text-5xl">
              <LuScrollText />
            </p>
            <p className="font-semibold text-lg">List NFT</p>
          </div>
          <div className="flex flex-col items-center gap-4 bg-card p-4 rounded-lg hover:bg-secondary cursor-pointer">
            <p className="text-5xl">
              <RiAuctionLine />
            </p>
            <p className="font-semibold text-lg">Auction NFT</p>
          </div>
          <div className="flex flex-col items-center gap-4 bg-card p-4 rounded-lg hover:bg-secondary cursor-pointer">
            <p className="text-5xl">
              <RiNftLine />
            </p>
            <p className="font-semibold text-lg">Mint NFT</p>
          </div>
        </div>
      }
    />
  );
}

function NavToWallet() {
  return (
    <div className="text-2xl cursor-pointer p-2 bg-card hover:bg-secondary rounded-full">
      <IoWalletOutline />
    </div>
  );
}

export default Navbar;

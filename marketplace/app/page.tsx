"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/public/artOceanLogo.svg";
import bgImg from "@/public/hpBackground.jpg";
import hpListing from "@/public/hpListing.png";
import hpAuction from "@/public/hpAuction.png";
import hpInsight from "@/public/hpInsight.png";
import hpTrust from "@/public/hpTrust.png";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { fadeInUp, staggerContainer, fadeInLeft } from "@/components/animations";
import { FaInstagram } from "react-icons/fa6";

export default function Home() {
  const { push } = useRouter();

  // Social media links
  const socialLinks = [{ name: "Instagram", href: "https://instagram.com/artocean", icon: FaInstagram }];

  return (
    <div className="m-[-16px] mt-[-75px]">
      <div
        className="relative flex items-center justify-center h-screen w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImg.src})` }}
      >
        <div className="absolute inset-0 bg-slate-300/10 backdrop-blur-[3px] z-0" />

        <div className="relative z-10 text-center w-full space-y-8">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <Image src={logo} alt="Logo" className="rounded-full size-44 md:size-60 mx-auto" />
          </motion.div>

          <div>
            <motion.h1
              className="text-slate-100 font-extrabold text-4xl md:text-6xl mb-4"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              Art Ocean
            </motion.h1>

            <motion.p
              className="text-slate-100 text-lg md:text-xl font-semibold max-w-2xl mx-auto p-2"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              Discover a curated marketplace where trust and quality lead the way. Browse with confidence – every listing is
              verified for your peace of mind.
            </motion.p>
          </div>
        </div>
      </div>

      <Separator />

      <div className="flex flex-col items-center justify-center w-full min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full md:bg-card md:rounded-2xl p-4 md:p-8">
          <motion.div variants={fadeInLeft} className="col-span-1">
            <Image src={hpListing} alt="Top NFT Listings" className="w-full" />
          </motion.div>

          <motion.div
            className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6"
            variants={staggerContainer}
          >
            <h1 className="text-4xl font-extrabold text-orange-400">Top Listings</h1>

            <p className="text-lg">
              Discover the latest NFTs as soon as they hit the market. Our Top Listings give you a head start on the most
              exciting drops from top creators.
            </p>

            <ul className="list-disc list-inside text-text space-y-2">
              <li>Get early access to newly listed NFTs</li>
              <li>Explore a curated selection of digital art and collectibles</li>
              <li>Be the first to discover and collect standout pieces</li>
              <li>Stay ahead of emerging trends in the NFT space</li>
            </ul>
          </motion.div>
        </div>

        <motion.div className="mt-6 flex gap-4" initial="hidden" animate="visible" variants={staggerContainer}>
          {[
            { text: "Buy NFT", linkTo: "listing" },
            { text: "Sell NFT", linkTo: "create" },
          ].map((opt) => (
            <motion.div key={opt.text} variants={fadeInUp}>
              <Button className="w-[150px]" onClick={() => push(opt.linkTo)}>
                {opt.text}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Separator />

      <div className="flex flex-col items-center justify-center w-full min-h-screen px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full md:bg-card md:rounded-2xl p-4 md:p-8">
          <motion.div
            className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6"
            variants={staggerContainer}
          >
            <h1 className="text-4xl font-extrabold text-blue-400">Top Auctions</h1>

            <p className="text-lg text-text">
              Compete for exclusive digital treasures in real-time. Our auction house features high-value NFTs from renowned
              creators.
            </p>

            <ul className="list-disc list-inside text-text space-y-2">
              <li>Live bidding wars with global participants</li>
              <li>Time-limited opportunities to grab rare assets</li>
              <li>Transparent bidding history and fair competition</li>
              <li>Stay on top of hot auctions ending soon</li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInLeft} className="col-span-1">
            <Image src={hpAuction} alt="Top NFT Auctions" className="w-full rounded-2xl shadow-lg" />
          </motion.div>
        </div>

        <motion.div className="mt-6 flex gap-4" initial="hidden" animate="visible" variants={staggerContainer}>
          {[
            { text: "Make Bid", linkTo: "auction" },
            { text: "Auction NFT", linkTo: "create" },
          ].map((opt) => (
            <motion.div key={opt.text} variants={fadeInUp}>
              <Button className="w-[150px]" onClick={() => push(opt.linkTo)}>
                {opt.text}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Separator />

      <div className="flex flex-col items-center justify-center w-full min-h-screen px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full md:bg-card md:rounded-2xl p-4 md:p-8">
          <motion.div variants={fadeInLeft} className="col-span-1">
            <Image src={hpInsight} alt="Top NFT Insights" className="w-full rounded-2xl shadow-lg" />
          </motion.div>

          <motion.div
            className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6"
            variants={staggerContainer}
          >
            <h1 className="text-4xl font-extrabold text-orange-400">Insightful Data</h1>

            <p className="text-lg">
              Make informed NFT decisions with real-time analytics, trends, and market sentiment data at your fingertips.
            </p>

            <ul className="list-disc list-inside text-text space-y-2">
              <li>Analyze price history and ownership patterns</li>
              <li>Track floor price changes and demand metrics</li>
              <li>Monitor top performers and market shifts</li>
              <li>Use insights to buy low and sell high</li>
            </ul>
          </motion.div>
        </div>
      </div>

      <Separator />

      <div className="flex flex-col items-center justify-center w-full min-h-screen px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full md:bg-card md:rounded-2xl p-4 md:p-8">
          <motion.div
            className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6"
            variants={staggerContainer}
          >
            <h1 className="text-4xl font-extrabold text-blue-400">Most Trusted</h1>

            <p className="text-lg">
              Your trust matters. All NFTs and creators are verified through rigorous checks to ensure authenticity and
              integrity.
            </p>

            <ul className="list-disc list-inside space-y-2">
              <li>Verified creator identities and listings</li>
              <li>Secure transactions with blockchain proof</li>
              <li>Zero-tolerance for plagiarism or scams</li>
              <li>Community-rated trust system for transparency</li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInLeft} className="col-span-1">
            <Image src={hpTrust} alt="Must Trusted" className="w-full rounded-2xl shadow-lg" />
          </motion.div>
        </div>
      </div>

      {/* Enhanced Footer Section */}
      <footer className="bg-slate-900 text-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          {/* Top Footer Section with Logo and Newsletter */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
            <div className="flex flex-col space-y-4 max-w-md">
              <div className="flex gap-3 items-center">
                <Image src={logo} alt="Art Ocean Logo" className="rounded-full size-12" />
                <h2 className="text-2xl font-bold text-white">Art Ocean</h2>
              </div>
              <p className="text-slate-400">
                Discover, collect, and sell extraordinary NFTs. Art Ocean is the largest NFT marketplace for all collectors
                and creators.
              </p>

              <p>Created by: Aryan Meher</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col sm:flex-row justify-between items-center border-t border-slate-800 pt-8">
            <div className="flex space-x-6 mb-4 sm:mb-0">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-slate-400 hover:text-blue-300 transition-colors"
                  aria-label={social.name}
                >
                  <span className="sr-only">{social.name}</span>
                  Ico <span className="uppercase text-sm">{social.name.substring(0, 1)}</span>
                </Link>
              ))}
            </div>

            <div className="text-slate-400 text-sm">
              <p>&copy; {new Date().getFullYear()} Art Ocean. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

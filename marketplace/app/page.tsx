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
import { FaInstagram, FaLinkedin, FaTwitch, FaTwitter } from "react-icons/fa6";
import useGetHomepageInsights from "@/hooks/useGetHomepageInsights";

export default function Home() {
  const { push } = useRouter();

  const socialLinks = [
    { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
    { name: "Twitter", href: "https://twitter.com", icon: FaTwitter },
    { name: "Twitch", href: "https://twitch.com", icon: FaTwitch },
    { name: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
  ];

  return (
    <div className="m-[-16px] mt-[-78px]">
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

      <div className="w-full flex items-center justify-center min-h-screen px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-7xl bg-card rounded-2xl px-8 py-12">
          {/* Left Image: Listings */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
            className="flex items-center justify-center"
          >
            <Image src={hpListing} alt="Top NFT Listings" className="object-cover rounded-xl w-[500px]" />
          </motion.div>

          {/* Center Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-center items-center md:items-start space-y-6 text-center md:text-left"
            variants={staggerContainer}
          >
            <h1 className="text-3xl font-extrabold text-gradient bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
              Discover & Bid on Exclusive NFTs
            </h1>

            <p className="text-lg text-muted-foreground">
              Whether youre looking to snag the newest NFT drop or win a high-stakes auction, our platform connects you to
              the digital art world’s hottest opportunities.
            </p>

            <ul className="list-disc list-inside text-muted-foreground space-y-2 text-left">
              <li>Early access to new listings & drops</li>
              <li>Participate in global live auctions</li>
              <li>Explore rare art and top-tier collectibles</li>
              <li>Stay ahead of NFT trends and creators</li>
            </ul>

            <div className="w-full flex justify-center items-center flex-wrap gap-4 pt-2">
              {[
                { text: "Buy NFT", linkTo: "listing", class: "buyButton" },
                { text: "Sell NFT", linkTo: "create", class: "sellButton" },
                { text: "Make Bid", linkTo: "auction", class: "buyButton" },
              ].map((opt) => (
                <motion.div
                  key={opt.text}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp}
                >
                  <Button variant="default" className={`${opt.class} w-[150px]`} onClick={() => push(opt.linkTo)}>
                    {opt.text}
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image: Auctions */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
            className="flex items-center justify-center"
          >
            <Image src={hpAuction} alt="Top NFT Auctions" className="object-cover rounded-xl w-[500px]" />
          </motion.div>
        </div>
      </div>

      <Separator />

      <MarketplaceStats />

      <Separator />

      <div className="flex flex-col items-center justify-center w-full min-h-screen p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full md:bg-card md:rounded-2xl p-4 md:p-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
            className="col-span-1"
          >
            <Image src={hpInsight} alt="Top NFT Insights" className="w-full rounded-2xl" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6"
            variants={staggerContainer}
          >
            <h1 className="text-4xl font-extrabold text-orange-300">Insightful Data</h1>

            <p className="text-lg">
              Make informed NFT decisions with real-time analytics, trends, and market sentiment data at your fingertips.
            </p>

            <ul className="list-disc list-inside text-text space-y-2 text-muted-foreground">
              <li>Analyze price history and ownership patterns</li>
              <li>Track floor price changes and demand metrics</li>
              <li>Monitor top performers and market shifts</li>
              <li>Use insights to buy low and sell high</li>
            </ul>
          </motion.div>
        </div>
      </div>

      <Separator />

      <div className="flex flex-col items-center justify-center w-full min-h-screen p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full md:bg-card md:rounded-2xl p-4 md:p-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6"
            variants={staggerContainer}
          >
            <h1 className="text-4xl font-extrabold text-blue-300">Most Trusted</h1>

            <p className="text-lg">
              Your trust matters. All NFTs and creators are verified through rigorous checks to ensure authenticity and
              integrity.
            </p>

            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Verified creator identities and listings</li>
              <li>Secure transactions with blockchain proof</li>
              <li>Zero-tolerance for plagiarism or scams</li>
              <li>Community-rated trust system for transparency</li>
            </ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
            className="col-span-1"
          >
            <Image src={hpTrust} alt="Must Trusted" className="w-full rounded-2xl" />
          </motion.div>
        </div>
      </div>

      {/* Enhanced Footer Section */}
      <footer className="bg-slate-950 text-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-4">
            <div className="flex gap-3 items-center mb-2">
              <Image src={logo} alt="Art Ocean Logo" className="rounded-full size-12" />
              <h2 className="text-2xl font-bold text-white">Art Ocean</h2>
            </div>
            <p className="text-slate-300 font-semibold text-sm">Discover a marketplace made for you - Art Ocean.</p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col sm:flex-row justify-between items-center border-t border-slate-800 pt-8">
            <div className="flex space-x-6 mb-4 sm:mb-0">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <Link
                  key={name}
                  href={href}
                  className="text-slate-400 hover:text-blue-300 transition-colors"
                  aria-label={name}
                >
                  {<Icon />}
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

function MarketplaceStats() {
  const { data } = useGetHomepageInsights();

  if (!data?.marketplace) return null;

  return (
    <div className="relative flex flex-col items-center justify-center py-16 w-full p-4">
      {/* Glowing background */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Gradient Heading */}
      <h1 className="text-4xl text-center font-extrabold mb-10 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent z-10">
        Marketplace Stats
      </h1>

      {/* Stats Grid */}
      <div className="flex flex-wrap gap-6 w-full max-w-5xl px-4 justify-center items-center">
        {Object.entries(data.marketplace).map(([key, value]) => (
          <div key={key} className="bg-card p-6 rounded-xl shadow-md text-center w-[250px]">
            <p className="text-md text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

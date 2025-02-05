"use client";
import Image from "next/image";
import logo from "@/public/ocean-svgrepo-com.svg";
import img1 from "@/public/hpImg1.svg";
import img2 from "@/public/hpImg2.svg";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function Home() {
  const features = [
    "🔥 Live Auctions – Bid on exclusive NFTs before time runs out!",
    "🚀 Trending Collections – Discover the most popular NFT projects.",
    "✨ New Listings – Get early access to fresh NFTs from top creators.",
  ];

  const whyUs = [
    "🔐 Secure & Transparent – Powered by blockchain for full ownership verification.",
    "⛽ Low Gas Fees – Optimized smart contracts for cost-efficient transactions.",
    "⚡ Fair & Fast Auctions – Automated NFT bidding system ensures fairness.",
    "🌍 Community-Driven – Join a vibrant community of NFT lovers & creators.",
  ];

  const { push } = useRouter();

  return (
    <div className="space-y-12 p-6">
      {/*Hero Section*/}
      <motion.div
        className="flex flex-col gap-4 items-center text-center z-10 relative"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <Image src={logo} alt="Logo" className="rounded-full size-40 md:size-48" />
        </motion.div>
        <h1 className="font-extrabold text-4xl md:text-5xl">Welcome to Art Ocean</h1>
      </motion.div>

      {/* Introduction */}
      <motion.p className="text-center text-lg md:text-xl" initial="hidden" animate="visible" variants={fadeInUp}>
        Buy, Sell, and Discover Unique Digital Assets. Whether you are an artist, collector, or investor, our marketplace
        offers a seamless experience to explore exclusive digital assets, from artwork and music to much more.
      </motion.p>

      {/* Features Section */}
      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-8"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div variants={fadeInLeft}>
          <Image src={img1} alt="NFT Auction" className="size-40 md:size-52" />
        </motion.div>
        <motion.ul className="space-y-4 text-lg md:text-xl" variants={staggerContainer}>
          {features.map((feature) => (
            <motion.li key={feature} variants={fadeInUp} className="flex items-center gap-2">
              {feature}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Why Us Section */}
      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-8"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.ul className="space-y-4 text-lg md:text-xl" variants={staggerContainer}>
          {whyUs.map((reason) => (
            <motion.li key={reason} variants={fadeInUp} className="flex items-center gap-2">
              {reason}
            </motion.li>
          ))}
        </motion.ul>
        <motion.div variants={fadeInRight}>
          <Image src={img2} alt="NFT Marketplace" className="size-40 md:size-52" />
        </motion.div>
      </motion.div>

      {/* Call to Action */}
      <div className="flex flex-col gap-4 items-center">
        <motion.p className="text-xl font-semibold" variants={fadeInUp}>
          Get Started Today
        </motion.p>
        <motion.div className="flex gap-4" initial="hidden" animate="visible" variants={staggerContainer}>
          {[
            { text: "Buy NFT", linkTo: "listings" },
            { text: "Bid on NFT", linkTo: "auctions" },
            { text: "Sell NFT", linkTo: "create" },
          ].map((opt) => (
            <motion.div key={opt.text} variants={fadeInUp}>
              <Button className="text-md font-semibold transition-all" onClick={() => push(opt.linkTo)}>
                {opt.text}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

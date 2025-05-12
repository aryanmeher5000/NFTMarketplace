"use client";
import Image from "next/image";
import logo from "@/public/ocean-svgrepo-com.svg";
import img1 from "@/public/hpImg1.svg";
import img2 from "@/public/hpImg2.svg";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";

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
  hidden: {},
  visible: {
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
  ];

  const { push } = useRouter();

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center h-screen w-full">
        <motion.div
          initial="hidden"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src={logo} alt="Logo" className="rounded-full size-56 md:size-64 lg:size-72 mb-6" />
        </motion.div>
        <motion.h1
          className="font-extrabold text-4xl md:text-6xl mb-4"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          Art Ocean
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl font-medium max-w-2xl"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          Discover a curated marketplace where trust and quality lead the way. Browse with confidence - every listing is
          verified for your peace of mind.
        </motion.p>
      </section>

      <Separator />

      {/* Features Section */}
      <section className="flex flex-col items-center justify-center w-full px-2 py-12">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-8"
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInLeft}>
            <Image src={img1} alt="NFT Auction" className="w-64 h-auto" />
          </motion.div>
          <motion.ul className="space-y-6 text-xl font-semibold max-w-lg" variants={staggerContainer}>
            {features.map((feature) => (
              <motion.li key={feature} variants={fadeInUp} className="flex items-center gap-2">
                {feature}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
        <motion.div className="mt-6 flex gap-4" initial="hidden" animate="visible" variants={staggerContainer}>
          {[
            { text: "Buy NFT", linkTo: "listings" },
            { text: "Bid on NFT", linkTo: "auctions" },
          ].map((opt) => (
            <motion.div key={opt.text} variants={fadeInUp}>
              <Button className="text-md font-semibold" onClick={() => push(opt.linkTo)}>
                {opt.text}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <Separator />

      {/* Why Us Section */}
      <section className="flex flex-col items-center justify-center w-full px-2 py-12">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-8"
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.ul className="space-y-6 text-xl max-w-lg" variants={staggerContainer}>
            {whyUs.map((reason) => (
              <motion.li key={reason} variants={fadeInUp} className="flex items-center gap-2 font-bold">
                {reason}
              </motion.li>
            ))}
          </motion.ul>
          <motion.div variants={fadeInRight}>
            <Image src={img2} alt="NFT Marketplace" className="w-52 h-auto" />
          </motion.div>
        </motion.div>
        <motion.div className="mt-6 flex gap-4" initial="hidden" animate="visible" variants={staggerContainer}>
          {[
            { text: "Sell NFT", linkTo: "create" },
            { text: "Auction NFT", linkTo: "create" },
          ].map((opt) => (
            <motion.div key={opt.text} variants={fadeInUp}>
              <Button className="text-md font-semibold" onClick={() => push(opt.linkTo)}>
                {opt.text}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/public/artOceanLogo.svg";
import bgImg from "@/public/hpBackground.jpg";
import hpListing from "@/public/hpListing.png";
import hpAuction from "@/public/hpAuction.png";
import hpInsight from "@/public/hpInsight.png";
import hpTrust from "@/public/hpTrust.png";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { fadeInLeft, staggerContainer } from "@/components/animations";
import { FaInstagram, FaLinkedin, FaTwitch, FaTwitter } from "react-icons/fa6";
import useGetHomepageInsights from "@/hooks/useGetHomepageInsights";
import { motion, HTMLMotionProps, Variants } from "framer-motion";
import { ReactNode } from "react";
import { fadeInUp } from "@/components/animations";
import { formatEther } from "viem";
import { formattedLabel, formattedValue } from "@/components/DisplayStats";

type MotionDivProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  variants?: Variants;
};

const MotionDiv = ({ children, variants = fadeInUp, ...props }: MotionDivProps) => (
  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={variants} {...props}>
    {children}
  </motion.div>
);

const SectionWrapper = ({ children }: { children: ReactNode }) => (
  <div className="w-full flex items-center justify-center min-h-screen px-4 py-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full md:bg-card md:rounded-2xl p-4 md:p-8">
      {children}
    </div>
  </div>
);

const FeatureList = ({ items }: { items: string[] }) => (
  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-left">
    {items.map((item, idx) => (
      <li key={idx}>{item}</li>
    ))}
  </ul>
);

const HeroSection = () => (
  <div
    className="relative flex items-center justify-center h-screen w-full bg-cover bg-center"
    style={{ backgroundImage: `url(${bgImg.src})` }}
  >
    <div className="absolute inset-0 bg-slate-300/10 backdrop-blur-[3px] z-0" />
    <div className="relative z-10 text-center w-full space-y-8">
      <MotionDiv>
        <Image src={logo} alt="Logo" className="rounded-full size-44 md:size-60 mx-auto" />
      </MotionDiv>
      <MotionDiv>
        <h1 className="text-slate-100 font-extrabold text-4xl md:text-6xl mb-4">Art Ocean</h1>
      </MotionDiv>
      <MotionDiv>
        <p className="text-slate-100 text-lg md:text-xl font-semibold max-w-2xl mx-auto p-2">
          Discover a curated marketplace where trust and quality lead the way. Browse with confidence – every listing is
          verified.
        </p>
      </MotionDiv>
    </div>
  </div>
);

const DiscoverSection = ({ push }: { push: (route: string) => void }) => (
  <>
    <div className="w-full flex items-center justify-center min-h-screen px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-7xl bg-card rounded-2xl px-8 py-12">
        <MotionDiv variants={fadeInLeft}>
          <Image src={hpListing} alt="Top NFT Listings" className="object-cover rounded-xl w-[500px]" />
        </MotionDiv>

        <div className="flex flex-col justify-center items-center md:items-start space-y-6 text-center md:text-left">
          <MotionDiv variants={staggerContainer}>
            <h1 className="text-3xl font-extrabold text-gradient bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
              Discover & Bid on Exclusive NFTs
            </h1>
            <p className="text-lg text-muted-foreground mt-4">
              Find the newest NFT drops or win high-stakes auctions — we connect you to the hottest opportunities.
            </p>
            <FeatureList
              items={[
                "Early access to new listings & drops",
                "Participate in global live auctions",
                "Explore rare art and top-tier collectibles",
                "Stay ahead of NFT trends and creators",
              ]}
            />
            <div className="w-full flex justify-center items-center flex-wrap gap-4 pt-4">
              <MotionDiv>
                <Button className="w-[150px] buyButton" onClick={() => push("listing")}>
                  Buy NFT
                </Button>
              </MotionDiv>
              <MotionDiv>
                <Button className="w-[150px] sellButton" onClick={() => push("create")}>
                  Sell NFT
                </Button>
              </MotionDiv>
              <MotionDiv>
                <Button className="w-[150px] buyButton" onClick={() => push("auction")}>
                  Make Bid
                </Button>
              </MotionDiv>
            </div>
          </MotionDiv>
        </div>

        <MotionDiv variants={fadeInLeft}>
          <Image src={hpAuction} alt="Top NFT Auctions" className="object-cover rounded-xl w-[500px]" />
        </MotionDiv>
      </div>
    </div>
    <Separator />
  </>
);

const InsightsSection = () => (
  <>
    <SectionWrapper>
      <MotionDiv variants={fadeInLeft}>
        <Image src={hpInsight} alt="Top NFT Insights" className="w-full rounded-2xl" />
      </MotionDiv>
      <div className="col-span-1 md:col-span-2 flex flex-col justify-center space-y-6">
        <MotionDiv variants={staggerContainer} className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-orange-300">Insightful Data</h1>
          <p className="text-lg text-muted-foreground my-4">Make informed NFT decisions with real-time analytics.</p>
          <FeatureList
            items={[
              "Analyze price history and ownership patterns",
              "Track floor price changes and demand metrics",
              "Monitor top performers and market shifts",
              "Use insights to buy low and sell high",
            ]}
          />
        </MotionDiv>
      </div>
    </SectionWrapper>
    <Separator />
  </>
);

const TrustSection = () => (
  <>
    <SectionWrapper>
      <div className="col-span-1 md:col-span-2 flex flex-col justify-center space-y-6">
        <MotionDiv variants={staggerContainer} className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-300">Most Trusted</h1>
          <p className="text-lg text-muted-foreground my-4">Your trust matters. All NFTs and creators are verified.</p>
          <FeatureList
            items={[
              "Verified creator identities and listings",
              "Secure transactions with blockchain proof",
              "Zero-tolerance for plagiarism or scams",
              "Community-rated trust system for transparency",
            ]}
          />
        </MotionDiv>
      </div>
      <MotionDiv variants={fadeInLeft}>
        <Image src={hpTrust} alt="Most Trusted" className="w-full rounded-2xl" />
      </MotionDiv>
    </SectionWrapper>
    <Separator />
  </>
);

const MarketplaceStats = () => {
  const { data } = useGetHomepageInsights();
  if (!data?.marketplace) return null;

  return (
    <div className="relative flex flex-col items-center justify-center py-16 w-full p-4">
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full blur-3xl opacity-20" />
      </div>

      <h1 className="text-4xl text-center font-extrabold mb-10 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent z-10">
        Marketplace Stats
      </h1>

      <div className="flex flex-wrap gap-6 w-full max-w-5xl px-4 justify-center items-center">
        {Object.entries(data.marketplace).map(([key, value]) => (
          <div key={key} className="bg-card p-6 rounded-xl shadow-md text-center w-[250px]">
            <p className="text-md text-muted-foreground capitalize">{formattedLabel(key)}</p>
            <p className="text-3xl font-bold">
              {formattedValue(key === "totalVolume" ? formatEther(BigInt(value)) : value)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-slate-200">
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4 flex gap-3 items-center">
        <Image src={logo} alt="Art Ocean Logo" className="rounded-full size-12" />
        <h2 className="text-2xl font-bold text-white">Art Ocean</h2>
      </div>
      <p className="text-slate-300 font-semibold text-sm mb-8">Discover a marketplace made for you - Art Ocean.</p>

      <div className="flex flex-col sm:flex-row justify-between items-center border-t border-slate-800 pt-8">
        <div className="flex space-x-6 mb-4 sm:mb-0">
          {[FaInstagram, FaTwitter, FaTwitch, FaLinkedin].map((Icon, i) => (
            <Link key={i} href="#" className="text-slate-400 hover:text-blue-300 transition-colors" aria-label={Icon.name}>
              <Icon />
            </Link>
          ))}
        </div>
        <div className="text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Art Ocean. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
);

export default function Home() {
  const { push } = useRouter();

  return (
    <div className="m-[-16px] mt-[-78px]">
      <HeroSection />
      <DiscoverSection push={push} />
      <InsightsSection />
      <TrustSection />
      <MarketplaceStats />
      <Separator />
      <Footer />
    </div>
  );
}

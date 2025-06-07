"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import logo from "@/public/artOceanLogo.svg";
import bgImg from "@/public/hpBackground.jpg";
import hpListing from "@/public/hpListing.png";
import hpAuction from "@/public/hpAuction.png";
import hpInsight from "@/public/hpInsight.png";
import hpTrust from "@/public/hpTrust.png";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { fadeInUp, staggerContainer, fadeInLeft } from "@/components/animations";
import { FaInstagram, FaLinkedin, FaTwitch, FaTwitter } from "react-icons/fa6";
import useGetHomepageInsights from "@/hooks/useGetHomepageInsights";
import { JSX, ReactNode } from "react";
import { IconType } from "react-icons";

interface SocialLink {
  name: string;
  href: string;
  icon: IconType;
}

interface ActionButton {
  text: string;
  linkTo: string;
  class: string;
}

interface FeatureSection {
  id: string;
  image: StaticImageData;
  imageAlt: string;
  title: string;
  titleClass: string;
  description: string;
  features: string[];
  layout: "image-text-image" | "image-text" | "text-image";
  showButtons?: boolean;
}

interface MotionDivProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
}

interface ActionButtonsProps {
  push: (route: string) => void;
}

interface FeaturesListProps {
  features: string[];
}

interface FeatureSectionProps {
  section: FeatureSection;
  push: (route: string) => void;
  showSeparator?: boolean;
}

// Configuration objects
const socialLinks: SocialLink[] = [
  { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { name: "Twitter", href: "https://twitter.com", icon: FaTwitter },
  { name: "Twitch", href: "https://twitch.com", icon: FaTwitch },
  { name: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
];

const actionButtons: ActionButton[] = [
  { text: "Buy NFT", linkTo: "listing", class: "buyButton" },
  { text: "Sell NFT", linkTo: "create", class: "sellButton" },
  { text: "Make Bid", linkTo: "auction", class: "buyButton" },
];

const featureSections: FeatureSection[] = [
  {
    id: "discover",
    image: hpListing,
    imageAlt: "Top NFT Listings",
    title: "Discover & Bid on Exclusive NFTs",
    titleClass: "text-gradient bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent",
    description:
      "Whether you're looking to snag the newest NFT drop or win a high-stakes auction, our platform connects you to the digital art world's hottest opportunities.",
    features: [
      "Early access to new listings & drops",
      "Participate in global live auctions",
      "Explore rare art and top-tier collectibles",
      "Stay ahead of NFT trends and creators",
    ],
    layout: "image-text-image",
    showButtons: true,
  },
  {
    id: "insights",
    image: hpInsight,
    imageAlt: "Top NFT Insights",
    title: "Insightful Data",
    titleClass: "text-orange-300",
    description:
      "Make informed NFT decisions with real-time analytics, trends, and market sentiment data at your fingertips.",
    features: [
      "Analyze price history and ownership patterns",
      "Track floor price changes and demand metrics",
      "Monitor top performers and market shifts",
      "Use insights to buy low and sell high",
    ],
    layout: "image-text",
  },
  {
    id: "trust",
    image: hpTrust,
    imageAlt: "Most Trusted",
    title: "Most Trusted",
    titleClass: "text-blue-300",
    description:
      "Your trust matters. All NFTs and creators are verified through rigorous checks to ensure authenticity and integrity.",
    features: [
      "Verified creator identities and listings",
      "Secure transactions with blockchain proof",
      "Zero-tolerance for plagiarism or scams",
      "Community-rated trust system for transparency",
    ],
    layout: "text-image",
  },
];

// Reusable Components
const MotionDiv: React.FC<MotionDivProps> = ({ children, variants = fadeInUp, className = "", ...props }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={variants}
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

const ActionButtons: React.FC<ActionButtonsProps> = ({ push }) => (
  <div className="w-full flex justify-center items-center flex-wrap gap-4 pt-2">
    {actionButtons.map((opt) => (
      <MotionDiv key={opt.text}>
        <Button variant="default" className={`${opt.class} w-[150px]`} onClick={() => push(opt.linkTo)}>
          {opt.text}
        </Button>
      </MotionDiv>
    ))}
  </div>
);

const FeaturesList: React.FC<FeaturesListProps> = ({ features }) => (
  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-left">
    {features.map((feature, index) => (
      <li key={index}>{feature}</li>
    ))}
  </ul>
);

const FeatureSection: React.FC<FeatureSectionProps> = ({ section, push, showSeparator = true }) => {
  const { image, imageAlt, title, titleClass, description, features, layout, showButtons } = section;

  const imageComponent = (
    <MotionDiv variants={fadeInLeft} className="flex items-center justify-center">
      <Image src={image} alt={imageAlt} className="object-cover rounded-xl w-[500px]" />
    </MotionDiv>
  );

  const contentComponent = (
    <MotionDiv
      className="flex flex-col justify-center items-center md:items-start space-y-6 text-center md:text-left"
      variants={staggerContainer}
    >
      <h1 className={`text-3xl md:text-4xl font-extrabold ${titleClass}`}>{title}</h1>
      <p className="text-lg text-muted-foreground">{description}</p>
      <FeaturesList features={features} />
      {showButtons && <ActionButtons push={push} />}
    </MotionDiv>
  );

  const renderLayout = () => {
    const baseClasses = "flex flex-col md:flex-row gap-6 w-full max-w-7xl";
    const cardClasses =
      layout === "image-text-image" ? "bg-card rounded-2xl px-8 py-12" : "md:bg-card md:rounded-2xl p-4 md:p-8";

    switch (layout) {
      case "image-text-image":
        return (
          <div className={`${baseClasses} ${cardClasses}`}>
            {imageComponent}
            <div className="flex flex-col justify-center items-center md:items-start space-y-6 text-center md:text-left">
              <MotionDiv variants={staggerContainer}>
                <h1 className={`text-3xl font-extrabold ${titleClass}`}>{title}</h1>
                <p className="text-lg text-muted-foreground mt-4">{description}</p>
                <div className="mt-4">
                  <FeaturesList features={features} />
                </div>
                {showButtons && (
                  <div className="mt-6">
                    <ActionButtons push={push} />
                  </div>
                )}
              </MotionDiv>
            </div>
            <MotionDiv variants={fadeInLeft} className="flex items-center justify-center">
              <Image src={hpAuction} alt="Top NFT Auctions" className="object-cover rounded-xl w-[500px]" />
            </MotionDiv>
          </div>
        );

      case "image-text":
        return (
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full ${cardClasses}`}>
            <MotionDiv variants={fadeInLeft} className="col-span-1">
              <Image src={image} alt={imageAlt} className="w-full rounded-2xl" />
            </MotionDiv>
            <div className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6">{contentComponent}</div>
          </div>
        );

      case "text-image":
        return (
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full ${cardClasses}`}>
            <div className="col-span-1 md:col-span-2 w-full flex flex-col justify-center space-y-6">{contentComponent}</div>
            <MotionDiv variants={fadeInLeft} className="col-span-1">
              <Image src={image} alt={imageAlt} className="w-full rounded-2xl" />
            </MotionDiv>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <div className="w-full flex items-center justify-center min-h-screen px-4 py-8">{renderLayout()}</div>
      {showSeparator && <Separator />}
    </>
  );
};

const HeroSection: React.FC = () => (
  <div
    className="relative flex items-center justify-center h-screen w-full bg-cover bg-center"
    style={{ backgroundImage: `url(${bgImg.src})` }}
  >
    <div className="absolute inset-0 bg-slate-300/10 backdrop-blur-[3px] z-0" />
    <div className="relative z-10 text-center w-full space-y-8">
      <MotionDiv>
        <Image src={logo} alt="Logo" className="rounded-full size-44 md:size-60 mx-auto" />
      </MotionDiv>
      <div>
        <MotionDiv>
          <h1 className="text-slate-100 font-extrabold text-4xl md:text-6xl mb-4">Art Ocean</h1>
        </MotionDiv>
        <MotionDiv>
          <p className="text-slate-100 text-lg md:text-xl font-semibold max-w-2xl mx-auto p-2">
            Discover a curated marketplace where trust and quality lead the way. Browse with confidence – every listing is
            verified for your peace of mind.
          </p>
        </MotionDiv>
      </div>
    </div>
  </div>
);

const Footer: React.FC = () => (
  <footer className="bg-slate-950 text-slate-200">
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4">
        <div className="flex gap-3 items-center mb-2">
          <Image src={logo} alt="Art Ocean Logo" className="rounded-full size-12" />
          <h2 className="text-2xl font-bold text-white">Art Ocean</h2>
        </div>
        <p className="text-slate-300 font-semibold text-sm">Discover a marketplace made for you - Art Ocean.</p>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center border-t border-slate-800 pt-8">
        <div className="flex space-x-6 mb-4 sm:mb-0">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <Link key={name} href={href} className="text-slate-400 hover:text-blue-300 transition-colors" aria-label={name}>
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

function MarketplaceStats(): JSX.Element | null {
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
            <p className="text-md text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home(): JSX.Element {
  const { push } = useRouter();

  return (
    <div className="m-[-16px] mt-[-78px]">
      <HeroSection />

      {featureSections.map((section, index) => (
        <FeatureSection key={section.id} section={section} push={push} showSeparator={index < featureSections.length - 1} />
      ))}

      <MarketplaceStats />
      <Separator />
      <Footer />
    </div>
  );
}

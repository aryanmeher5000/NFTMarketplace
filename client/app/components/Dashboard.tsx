"use client";
import { Separator } from "@/components/ui/separator";
import { OutputData } from "@/fetchers/fetchDashboardData";
import { useRouter, useSearchParams } from "next/navigation";
import ImgWithFallback from "@/components/ImgWithFallback";
import CardGrid from "@/components/CardGrid";
import { motion } from "framer-motion";
import { scaleUp, slideIn } from "@/components/animations";

const Dashboard = ({ data }: { data: OutputData[] | null }) => {
  return (
    <div>
      <Filters />
      <Separator orientation="horizontal" className="my-2" />

      <CardGrid DisplayCard={Card} displayData={data} />
    </div>
  );
};

function Card({ id, metadata }: OutputData) {
  const router = useRouter();
  const params = useSearchParams();
  const type = params.get("type") || "listing"; // Default to "listing" if null

  // Corrected Mapping
  const mapping: Record<string, string> = {
    listing: "/listings",
    auction: "/auctions",
    auctioned: "/sold",
    bought_listings: "/sold",
    bought_auctions: "/auctioned",
  };

  const destination = mapping[type] || "/dashboard";

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={scaleUp}
      key={id}
      className="bg-card rounded-lg overflow-hidden cursor-pointer"
      onClick={() => router.push(`${destination}/${id}`)}
    >
      <ImgWithFallback
        imgSrc={metadata?.raw.metadata.image}
        style="w-full rounded-t-lg object-cover duration-300 hover:scale-105 hover:rounded-xl"
      />
      <motion.div initial="hidden" animate="visible" variants={slideIn}>
        <p className="p-4 text-lg font-bold">{metadata?.raw.metadata.name || "(Name Not Provided)"}</p>
      </motion.div>
    </motion.div>
  );
}

function Filters() {
  const options = [
    { label: "Listed", value: "listing" },
    { label: "Sold", value: "sold" },
    { label: "Auction", value: "auction" },
    { label: "Auctioned", value: "auctioned" },
    { label: "Unauctioned", value: "unauctioned" },
    { label: "Bought (Listings)", value: "bought_listings" },
    { label: "Bought (Auctions)", value: "bought_auctions" },
  ];

  const params = useSearchParams();
  const router = useRouter();
  const currentFilter = params.get("type");

  function handleChange(opt: string) {
    const url = new URLSearchParams(params.toString());
    url.set("type", opt);
    router.push(`?${url.toString()}`, { scroll: false });
  }

  return (
    <div className="flex gap-2 justify-center overflow-auto w-full">
      {options.map(({ label, value }) => (
        <p
          key={value}
          className={`w-fit cursor-pointer text-sm font-semibold hover:bg-muted px-4 py-1 rounded-lg bg-card ${
            (currentFilter || "listing") === value && "bg-muted"
          }`}
          onClick={() => handleChange(value)}
        >
          {label}
        </p>
      ))}
    </div>
  );
}

export default Dashboard;

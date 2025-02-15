"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import useWallet from "@/useWallet";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { push } = useRouter();
  const { address } = useWallet();

  useEffect(() => {
    if (!address) {
      toast("Please connect your wallet to visit Dashboard!");
      push("/");
    }
  }, [address, push]);

  if (!address) return null; // Prevents rendering children before redirection

  return <div>{children}</div>;
};

export default DashboardLayout;

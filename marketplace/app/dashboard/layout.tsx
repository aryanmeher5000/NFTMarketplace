"use client";
import { useAccount } from "wagmi";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { isConnected } = useAccount();

  if (!isConnected) return null;

  return <div>{children}</div>;
};

export default DashboardLayout;

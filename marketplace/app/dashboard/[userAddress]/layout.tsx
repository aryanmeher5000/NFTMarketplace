import { ReactNode } from "react";
import LayoutHelper from "./LayoutHelper";

const layout = async ({ children, params }: { children: ReactNode; params: Promise<{ userAddress: `0x${string}` }> }) => {
  const { userAddress } = await params;
  return <LayoutHelper userAddress={userAddress}>{children}</LayoutHelper>;
};

export default layout;

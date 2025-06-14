import AuthProvider from "@/providers/AuthProvider";
import { PropsWithChildren } from "react";

const ActivityLayout = ({ children }: PropsWithChildren) => {
  return <AuthProvider>{children}</AuthProvider>;
};

export default ActivityLayout;

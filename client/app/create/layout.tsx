"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const { push } = useRouter();

  return <div>{children}</div>;
};

export default AuthLayout;

import AuthProvider from "@/providers/AuthProvider";
import { PropsWithChildren } from "react";

const CreateLayout = ({ children }: PropsWithChildren) => {
  return <AuthProvider>{children}</AuthProvider>;
};

export default CreateLayout;

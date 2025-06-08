import ConnectWallet from "@/components/ConnectWallet";

import getUserAddress from "@/lib/getUserAddress";
import DisplayOptions from "./DisplayOptions";

async function Create() {
  const userAddress = await getUserAddress();
  if (!userAddress) return <ConnectWallet isPopUp={false} />;

  return <DisplayOptions />;
}

export default Create;

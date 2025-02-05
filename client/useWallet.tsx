import { useContext } from "react";
import { WalletContext } from "./WalletContextProvider";

function useWallet() {
  const { address, setAddress } = useContext(WalletContext);

  return { address, setAddress };
}

export default useWallet;

import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SiweMessage } from "siwe";
import { Connector, CreateConnectorFn, useConnect, useDisconnect, useSignMessage } from "wagmi";

interface ServerResponse {
  ok: boolean;
  address: string;
}

async function getNonce(): Promise<string> {
  const res = await axios.get<{ nonce: string }>("/api/nonce");
  return res.data.nonce;
}

function useVerifySignature() {
  return useMutation({
    mutationFn: async (params: { signature: string; message: string }) => {
      const res = await axios.post<ServerResponse>("/api/siwe/verify", params);
      return res.data;
    },
  });
}

export default function useConnectSignUser() {
  const { connectAsync } = useConnect();
  const { disconnect } = useDisconnect();
  const { signMessageAsync } = useSignMessage();
  const { refresh } = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const verifyMutation = useVerifySignature();

  const connectAndSignIn = async (connector: Connector<CreateConnectorFn>) => {
    setIsLoading(true);
    setError(null);

    try {
      // Connect wallet first
      const { accounts, chainId: connectedChainId } = await connectAsync({ connector });
      const connectedAddress = accounts[0];

      // Fetch nonce
      const nonce = await getNonce();

      // Create SIWE message
      const message = new SiweMessage({
        domain: window.location.host,
        address: connectedAddress as `0x${string}`,
        statement: "Sign in with Ethereum",
        uri: window.location.origin,
        version: "1",
        chainId: Number(connectedChainId),
        nonce: nonce,
      });

      // Sign message
      const signature = await signMessageAsync({ message: message.prepareMessage() });

      // Verify signature
      const res = await verifyMutation.mutateAsync({ signature, message: message.prepareMessage() });
      if (!res.ok) throw new Error("Signature verification failed");

      setIsLoading(false);
      refresh();
    } catch (err) {
      disconnect();
      console.error("Connection error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong, please try again later!");
      setIsLoading(false);
      throw err;
    }
  };

  return {
    connectAndSignIn,
    isLoading,
    error,
  };
}

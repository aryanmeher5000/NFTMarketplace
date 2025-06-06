import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useAccount, useDisconnect } from "wagmi";

function useLogout() {
  return useMutation({
    mutationFn: async () => {
      const res = await axios.post("/api/siwe/logout");
      return res.data;
    },
  });
}

export default function useDisconnectUser() {
  const { isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const logoutMutation = useLogout();

  async function disconnectUser() {
    if (!isConnected) return;

    try {
      await logoutMutation.mutateAsync();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      disconnect();
    }
  }

  return {
    disconnectUser,
    isLoading: logoutMutation.isPending,
    error: logoutMutation.error,
  };
}

import invalidateQueries from "@/lib/invalidateQueries";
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
  const { mutate, isPending, error } = useLogout();

  async function disconnectUser() {
    if (!isConnected) return;

    try {
      mutate();
      invalidateQueries(["dashboard", "activity"]);
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      disconnect();
    }
  }

  return {
    disconnectUser,
    isLoading: isPending,
    error: error,
  };
}

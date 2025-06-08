import { isServer } from "@tanstack/react-query";
import getQueryClient from "./getQueryClient";

export default function invalidateQueries(queryKeys: (string | string[])[]) {
  if (isServer) return;

  const queryClient = getQueryClient();

  queryKeys.forEach((queryKey) => {
    // Ensure queryKey is always an array (React Query expects an array)
    const normalizedKey = Array.isArray(queryKey) ? queryKey : [queryKey];
    queryClient.invalidateQueries({ queryKey: normalizedKey, exact: false });
  });
}

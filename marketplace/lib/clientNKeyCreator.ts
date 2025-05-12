import createQueryKey from "./createQueryKey";
import getQueryClient from "./getQueryClient";

export function clientKeyCreator(pageName: string, searchParams: object, variables?: object) {
  const queryClient = getQueryClient();
  const queryKey = createQueryKey(pageName, searchParams, variables);

  return { queryClient, queryKey };
}

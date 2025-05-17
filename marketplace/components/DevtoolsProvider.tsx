import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function ReactQueryDevtoolsConfig() {
  const curEnv = process.env.NODE_ENV;

  if (curEnv === "production") return null;
  return <ReactQueryDevtools initialIsOpen={false} />;
}

export default ReactQueryDevtoolsConfig;

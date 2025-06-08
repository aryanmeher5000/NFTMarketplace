import SomethingWentWrong from "@/components/SomethingWentWrong";
import React from "react";

const ActivityError = ({ error, reset }: { error: Error; reset: () => void }) => (
  <SomethingWentWrong error={error} reset={reset} />
);

export default ActivityError;

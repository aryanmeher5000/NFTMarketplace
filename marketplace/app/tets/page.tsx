import { Input } from "@/components/ui/input";
import { useEffect, useRef } from "react";

const Tets = () => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    console.log(typeof ref.current?.value);

    console.log(ref.current?.value);
  }, [ref.current?.value]);

  return <Input ref={ref} />;
};

export default Tets;

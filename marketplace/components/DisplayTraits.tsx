import { becomeVisible, slideRight } from "@/components/animations";
import { motion } from "framer-motion";

function DisplayTraits({ traits }: { traits?: { trait_type: string; value: string }[] }) {
  if (!traits || traits.length === 0)
    return (
      <div>
        <motion.p initial="hidden" animate="visible" variants={becomeVisible} className="text-md text-muted-foreground">
          Traits
        </motion.p>
        <p className="p-4">NFT Traits not provided!</p>
      </div>
    );

  return (
    <div className="space-y-4">
      <motion.p initial="hidden" animate="visible" variants={becomeVisible} className="text-md text-muted-foreground">
        Traits
      </motion.p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {traits.map((k, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center bg-card p-4 rounded-lg space-y-2"
            initial="hidden"
            animate="visible"
            variants={slideRight}
          >
            <p className="text-md text-muted-foreground">{k.trait_type}</p>
            <p className="text-xl font-semibold">{k.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default DisplayTraits;

import { motion } from "framer-motion";

const slideRight = {
  hidden: { opacity: 0, x: 10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.2, ease: "easeInOut", delay: 0.1 } },
};

const becomeVisible = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: "easeOut" } },
};

function DisplayTraits({ traits }: { traits?: { trait_type: string; value: string }[] }) {
  return (
    <div className="space-y-4">
      <motion.p initial="hidden" animate="visible" variants={becomeVisible} className="text-md text-muted-foreground">
        Traits
      </motion.p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {traits && traits.length > 0 ? (
          traits.map((k, index) => (
            <motion.div
              key={k.trait_type + index}
              className="flex flex-col items-center bg-card p-4 rounded-lg space-y-2"
              initial="hidden"
              animate="visible"
              variants={slideRight}
            >
              <p className="text-md text-muted-foreground">{k.trait_type}</p>
              <p className="text-xl font-semibold">{k.value}</p>
            </motion.div>
          ))
        ) : (
          <p className="py-2">Trait not provided</p>
        )}
      </div>
    </div>
  );
}

export default DisplayTraits;

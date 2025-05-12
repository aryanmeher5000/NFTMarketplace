import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const becomeVisible = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

function DisplayDescription({ description }: { description?: string }) {
  return (
    <motion.div initial="hidden" animate="visible" variants={becomeVisible}>
      <Accordion type="single" collapsible className="bg-card p-4 rounded-lg">
        <AccordionItem value="item1">
          <AccordionTrigger className="text-lg">Description</AccordionTrigger>
          <AccordionContent>{description ? description : "Description not provided."}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </motion.div>
  );
}

export default DisplayDescription;

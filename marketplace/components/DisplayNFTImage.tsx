import Image from "next/image";
import logo from "@/public/marketplaceLogo.webp";
import { motion } from "framer-motion";

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

function DisplayNFTImage() {
  return (
    <motion.div className="w-full h-full flex flex-col justify-center" initial="hidden" animate="visible" variants={scaleUp}>
      <Image src={logo} alt="NFT" className="rounded-lg object-cover" />
    </motion.div>
  );
}

export default DisplayNFTImage;

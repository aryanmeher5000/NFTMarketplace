"use client";

import { motion } from "framer-motion";
import ImgWithFallback from "./ImgWithFallback";
import { scaleUp, slideIn } from "./animations";

interface InputProps {
  imgSrc?: string;
  onClick: () => void;
  CardContent: React.ReactElement;
  ExtraButtons?: React.ReactElement;
}

function CardTemplate({ imgSrc, onClick, CardContent, ExtraButtons = undefined }: InputProps) {
  return (
    <motion.div className="rounded-xl bg-card" initial="hidden" animate="visible" variants={scaleUp}>
      <div className="cursor-pointer hover:opacity-90 transition-opacity" onClick={onClick}>
        <div className="overflow-hidden rounded-t-2xl">
          <ImgWithFallback
            imgSrc={imgSrc}
            style="w-full h-[225px] object-cover duration-300 hover:scale-105 hover:rounded-xl"
          />
        </div>

        <motion.div initial="hidden" animate="visible" variants={slideIn}>
          {CardContent}
        </motion.div>
      </div>

      {ExtraButtons && (
        <motion.div initial="hidden" animate="visible" variants={slideIn}>
          {ExtraButtons}
        </motion.div>
      )}
    </motion.div>
  );
}

export default CardTemplate;

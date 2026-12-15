import { motion, useReducedMotion } from "motion/react";

const Card = ({ style, text, image, containerRef }) => {
  const prefersReducedMotion = useReducedMotion();

  return image && !text ? (
    <motion.img
      className="absolute w-15 cursor-grab select-none active:cursor-grabbing active:opacity-85"
      style={style}
      src={image}
      alt=""
      aria-hidden="true"
      drag
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
      dragConstraints={containerRef}
      dragElastic={1}
    />
  ) : (
    <motion.div
      className="absolute w-[12rem] px-5 py-3 text-sm font-medium text-left text-ink rounded-pill border border-rule-2 bg-paper-3 cursor-grab select-none active:cursor-grabbing active:opacity-85"
      style={style}
      drag
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
      dragConstraints={containerRef}
      dragElastic={0.5}
      dragMomentum={!prefersReducedMotion}
    >
      {text}
    </motion.div>
  );
};

export default Card;
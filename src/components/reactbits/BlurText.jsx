import { motion } from "framer-motion";

const BlurText = ({
  text = "",
  delay = 0.06,
  className = "",
  as: Component = "h1",
}) => {
  const words = text.split(" ");
  const MotionTag = motion[Component] || motion.h1;

  return (
    <MotionTag className={`flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: "blur(10px)", y: 14 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.45,
            delay: idx * delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
          style={{ fontFamily: "inherit", letterSpacing: "inherit" }}
        >
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
};

export default BlurText;

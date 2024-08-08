import { motion } from "framer-motion";

const images = [
  "/images/media/kompas.png",
  "/images/media/krjogja.png",
  "/images/media/idn.png",
  "/images/media/kumparan.png",
  "/images/media/liputan.png",
  "/images/media/jogja-aja.png",
  "/images/media/tribunjogja.png",
];

const marqueeVariants = {
  animate: {
    x: [0, -2000],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 20, // Durasi lebih cepat
        ease: "linear",
      },
    },
  },
};

const reverseMarqueeVariants = {
  animate: {
    x: [0, 2000],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 20, // Durasi lebih cepat
        ease: "linear",
      },
    },
  },
};

const MediaMassa = () => {
  return (
    <div className="bg-[#04397D]  relative">
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#04397D] via-transparent to-[#04397D]" />
      <div className="overflow-hidden whitespace-nowrap py-4">
        <motion.div
          className="flex"
          variants={marqueeVariants}
          animate="animate">
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Logo ${index + 1}`}
              className="inline-block mx-4 h-[70px] rounded-md"
            />
          ))}
        </motion.div>
      </div>
      <div className="overflow-hidden whitespace-nowrap py-4">
        <motion.div
          className="flex"
          variants={reverseMarqueeVariants}
          animate="animate">
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Logo ${index + 1}`}
              className="inline-block mx-4 h-[70px] rounded-md"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MediaMassa;

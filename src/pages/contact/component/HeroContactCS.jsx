import { motion } from "framer-motion";

const HeroContactCS = () => {
  return (
    <section className="bg-[#04397D] text-white min-h-[60vh] flex items-center justify-center">
      <div className="text-center mt-[12vh] p-2">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold font-title leading-tight mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>
          Hubungi Kami
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl mb-8 max-w-4xl mx-auto font-medium font-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}>
          Kami di sini untuk membantu Anda! Apakah Anda memiliki pertanyaan,
          membutuhkan bantuan, atau ingin tahu lebih banyak tentang program
          kami? Jangan ragu untuk menghubungi kami.
        </motion.p>
      </div>
    </section>
  );
};

export default HeroContactCS;

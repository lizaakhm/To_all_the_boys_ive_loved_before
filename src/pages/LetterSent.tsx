import { motion } from "framer-motion";
import letterBoxImg from "@/assets/letter-box.png";

const FloatingLetter = ({ delay, x, y }: { delay: number; x: number; y: number }) => (
  <motion.div
    className="absolute text-2xl select-none"
    style={{ left: `${x}%`, top: `${y}%` }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: [0, 1, 1, 0], y: [20, -10, -30, -50] }}
    transition={{ delay, duration: 4, repeat: Infinity, ease: "easeInOut" }}
  >
    💌
  </motion.div>
);

const LetterSent = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background overflow-hidden">
      {/* Floating letters */}
      <FloatingLetter delay={0} x={30} y={35} />
      <FloatingLetter delay={1.2} x={65} y={30} />
      <FloatingLetter delay={2.5} x={45} y={40} />
      <FloatingLetter delay={0.8} x={20} y={50} />
      <FloatingLetter delay={1.8} x={75} y={45} />

      {/* Box with lid animation */}
      <motion.div
        className="relative mb-6"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Lid overlay — subtle open/close */}
        <motion.div
          className="absolute -top-4 left-1/2 z-10 h-16 w-[280px] -translate-x-1/2 origin-bottom"
          animate={{ rotateX: [0, -25, 0] }}
          transition={{
            delay: 0.8,
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut",
          }}
          style={{ perspective: 600 }}
        >
          <div className="h-full w-full rounded-t-full bg-gradient-to-b from-muted/60 to-transparent" />
        </motion.div>

        <img
          src={letterBoxImg}
          alt="Box full of love letters"
          width={300}
          height={300}
          className="relative z-0 drop-shadow-lg"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="font-handwritten text-3xl text-accent tracking-wide"
      >
        letter sent.
      </motion.p>
    </div>
  );
};

export default LetterSent;

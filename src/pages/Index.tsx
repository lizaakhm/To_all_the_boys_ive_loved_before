import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import envelopesImg from "@/assets/envelopes.png";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background cursor-pointer select-none"
      onClick={() => navigate("/write")}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="mb-8"
      >
        <img
          src={envelopesImg}
          alt="Stack of love letters"
          width={320}
          height={320}
          className="drop-shadow-lg"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.5 }}
        className="font-handwritten text-2xl text-muted-foreground tracking-wide"
      >
        click to write a letter...
      </motion.p>
    </div>
  );
};

export default Index;

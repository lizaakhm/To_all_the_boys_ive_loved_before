import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import stampImg from "@/assets/stamp.png";

const WriteLetter = () => {
  const navigate = useNavigate();
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async () => {
    if (!to || !from || !message) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setSending(true);
    console.log("Checking Key:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

    console.log("Sending email to:", to);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
        to_email  : to,
          name: from,
          message: message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      navigate("/sent");
    } catch (err) {
      console.error(err);
      setError("Failed to send letter. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-lg rounded-lg bg-card p-8 shadow-soft"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 31px, hsl(0 25% 82% / 0.3) 31px, hsl(0 25% 82% / 0.3) 32px)",
        }}
      >
        {/* Stamp */}
        <img
          src={stampImg}
          alt="Love stamp"
          width={72}
          height={72}
          loading="lazy"
          className="absolute right-6 top-6"
        />

        <h1 className="mb-8 font-serif text-2xl font-bold tracking-wider text-accent uppercase">
          A Letter
        </h1>

        {/* To field */}
        <div className="mb-4 flex items-center gap-2">
          <label className="font-serif text-sm font-semibold uppercase tracking-widest text-accent">
            To:
          </label>
          <input
            type="email"
            placeholder="add an email"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="flex-1 border-b border-dashed border-accent bg-transparent pb-1 font-handwritten text-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />
        </div>

        {/* From field */}
        <div className="mb-6 flex items-center gap-2">
          <label className="font-serif text-sm font-semibold uppercase tracking-widest text-accent">
            From:
          </label>
          <input
            type="text"
            placeholder="your name"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="flex-1 border-b border-dashed border-accent bg-transparent pb-1 font-handwritten text-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />
        </div>

        {/* Message */}
        <div className="mb-6">
          <label className="mb-2 block font-serif text-sm font-semibold uppercase tracking-widest text-accent">
            Dear,
          </label>
          <textarea
            placeholder="Write your heart out..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={8}
            className="w-full resize-none rounded-md border border-border bg-card/50 p-4 font-handwritten text-lg leading-8 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {error && (
          <p className="mb-3 text-center font-handwritten text-sm text-destructive">
            {error}
          </p>
        )}

        {/* Send button */}
        <div className="flex justify-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            disabled={sending}
            onClick={handleSend}
            className="rounded-full bg-primary px-8 py-2.5 font-serif text-sm font-semibold uppercase tracking-widest text-primary-foreground shadow-letter transition-colors hover:bg-accent disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default WriteLetter;

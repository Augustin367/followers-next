"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

export default function InstagramIcon() {
  return (
      <Link
        href={process.env.NEXT_PUBLIC_INSTAGRAM_URL!}
        target="_blank"
        rel="noopener noreferrer"
    >
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut"
        }}
      >
        <Instagram
          className="animate-spin hover:scale-120"
        />
      </motion.div>
    </Link>
  );
}
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingWhatsapp() {
  const [waNumber, setWaNumber] = useState("");

  useEffect(() => {
    async function fetchProfile() {
      const { data } = await supabase.from("profile").select("whatsapp_number").limit(1).single();
      if (data?.whatsapp_number) {
        setWaNumber(data.whatsapp_number);
      }
    }
    fetchProfile();
  }, []);

  if (!waNumber) return null;

  const waLink = `https://wa.me/${waNumber}`;

  return (
    <AnimatePresence>
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
        href={waLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_10px_40px_-10px_rgba(34,197,94,0.8)] hover:scale-110 hover:bg-green-400 transition-all group"
        aria-label="Contact us on WhatsApp"
      >
        <WhatsappIcon className="w-7 h-7" />
        <span className="absolute right-full mr-4 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-gray-100 text-xs font-bold py-2 px-4 rounded-xl shadow-xl opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap">
          Chat with us
        </span>
      </motion.a>
    </AnimatePresence>
  );
}

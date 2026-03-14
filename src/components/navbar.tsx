"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";
import { WhatsappIcon } from "@/components/whatsapp-icon";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { lang, setLang, t } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profile, setProfile] = useState<any>({ name: "", whatsapp_number: "" });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    async function fetchProfile() {
      const { data } = await supabase.from("profile").select("name, whatsapp_number, avatar_url").limit(1).single();
      if (data) setProfile(data);
    }
    fetchProfile();
  }, []);

  const displayName = profile.name
    ? profile.name.split(" ").slice(0, 1).join("") + "." + (profile.name.split(" ")[1]?.[0] || "")
    : null;

  const waLink = profile.whatsapp_number
    ? `https://wa.me/${profile.whatsapp_number}`
    : "#";

  const navLinks = [
    { name: t("nav_portfolio"), href: "#portfolio" },
    { name: t("nav_about"), href: "#about" },
    { name: t("nav_skills"), href: "#skills" },
    { name: t("nav_services"), href: "#services" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass-elegant py-2 border-b border-border/50" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center elegant-shadow group-hover:scale-105 transition-transform overflow-hidden border border-zinc-300 dark:border-zinc-700 shrink-0">
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">
                {displayName || "ME"}
              </span>
            )}
          </div>
          {displayName && (
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
              {displayName.split(".")[0]}.<span className="text-zinc-400 dark:text-zinc-300">{displayName.split(".")[1]?.toUpperCase()}</span>
            </span>
          )}
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-4 font-medium text-sm">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}
              className="text-foreground/80 hover:text-foreground transition-colors px-2 py-1">
              {link.name}
            </Link>
          ))}

          {/* Lang Toggle */}
          <button
            onClick={() => setLang(lang === "en" ? "id" : "en")}
            className="px-3 py-1.5 rounded-full border border-border bg-background/60 hover:bg-muted text-foreground/70 hover:text-foreground transition-all text-xs font-bold tracking-widest ml-2"
            title="Ganti Bahasa / Switch Language"
          >
            {lang === "en" ? "ID" : "EN"}
          </button>

          {/* Theme Toggle */}
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full border border-border bg-background hover:bg-muted text-foreground transition-colors">
            <Sun className="h-4 w-4 hidden dark:block" />
            <Moon className="h-4 w-4 block dark:hidden" />
          </button>

          {/* CTA */}
          <a href={waLink} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 bg-foreground text-background px-6 py-2.5 rounded-full hover:scale-105 transition-transform font-semibold text-sm elegant-shadow">
            <WhatsappIcon className="w-4 h-4" />
            {t("nav_lets_talk")}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2">
          {/* Lang Toggle Mobile */}
          <button
            onClick={() => setLang(lang === "en" ? "id" : "en")}
            className="px-2.5 py-1 rounded-full border border-border bg-background/60 text-foreground/70 text-xs font-bold tracking-widest"
          >
            {lang === "en" ? "ID" : "EN"}
          </button>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full border border-border bg-background">
            <Sun className="h-4 w-4 hidden dark:block" />
            <Moon className="h-4 w-4 block dark:hidden" />
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-full bg-foreground text-background">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass-elegant border-t border-border overflow-hidden mt-2">
            <div className="flex flex-col p-6 space-y-4 font-semibold text-center text-lg">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)}
                  className="hover:text-foreground transition-colors py-2 border-b border-border/30">
                  {link.name}
                </Link>
              ))}
              <a href={waLink} target="_blank" rel="noreferrer"
                className="flex justify-center items-center gap-2 bg-foreground text-background py-4 rounded-xl mt-4 max-w-xs mx-auto w-full text-center">
                <WhatsappIcon className="w-5 h-5" />
                {t("nav_hire_me")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

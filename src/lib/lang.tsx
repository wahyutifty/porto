"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "en" | "id";

export const translations = {
  en: {
    // Navbar
    nav_portfolio: "Portfolio",
    nav_about: "About",
    nav_skills: "Skills",
    nav_services: "Services",
    nav_lets_talk: "LET'S TALK",
    nav_hire_me: "Hire Me",

    // Hero
    hero_view_projects: "View Projects",
    hero_setup_tagline: "Setup tagline in admin",
    hero_setup_bio: "Add your biography via dashboard",
    hero_setup_tagline_mobile: "Setup tagline in admin →",
    hero_setup_bio_mobile: "Add bio via dashboard",

    // Resume
    resume_label: "Resume / About",
    resume_work: "Work Experience",
    resume_education: "Education",
    resume_download: "Download Resume",
    resume_no_cv: "CV not uploaded yet",
    resume_setup_name: "Fill name in Settings",
    resume_setup_bio: "Fill bio in Admin → Settings",
    resume_no_work: "No work experience yet. Add via Admin → Resume.",
    resume_no_edu: "No education yet. Add via Admin → Resume.",

    // Portfolio
    portfolio_label: "Selected Archive",
    portfolio_heading_1: "Featured",
    portfolio_heading_2: "Works.",
    portfolio_desc: "Carefully curated projects demonstrating strategy, design, and motion.",
    portfolio_entries: "Entries",
    portfolio_empty_title: "Featured Works.",
    portfolio_empty_desc: "No featured cases yet. Add them via Admin Dashboard.",
    portfolio_view_detail: "View Detail",
    portfolio_click_play: "Click to play film",

    // Testimonials
    testi_label: "Success Stories",
    testi_heading: "What Clients\nAre Saying.",

    // FAQ
    faq_label: "Inquiries",
    faq_heading: "Frequently\nAsked.",
    faq_desc: "Find answers to the most common questions about my creative process and collaboration models.",

    // Skills
    skills_heading: "Core Competencies",

    // Pricing
    pricing_label: "Collaborate",
    pricing_heading: "Engagement\nModels.",
    pricing_desc: "Transparent pricing tailored for independent creators and growing agencies.",
    pricing_inquire: "Inquire Now",
    pricing_favored: "Favored ★",

    // Software
    software_heading: "Tools & Software",

    // Footer
    footer_ready: "Ready to",
    footer_create: "Create?",
    footer_desc: "Let's build something extraordinary together. Whether it's a new brand identity, a cinematic video, or a beautiful web experience.",
    footer_cta: "START A PROJECT",
    footer_rights: "ALL RIGHTS RESERVED.",
  },

  id: {
    // Navbar
    nav_portfolio: "Portfolio",
    nav_about: "Tentang",
    nav_skills: "Keahlian",
    nav_services: "Layanan",
    nav_lets_talk: "HUBUNGI",
    nav_hire_me: "Hire Me",

    // Hero
    hero_view_projects: "Lihat Proyek",
    hero_setup_tagline: "Isi tagline di admin",
    hero_setup_bio: "Tambahkan biografi Anda via dashboard",
    hero_setup_tagline_mobile: "Isi tagline di admin →",
    hero_setup_bio_mobile: "Tambahkan bio via dashboard",

    // Resume
    resume_label: "Resume / Tentang",
    resume_work: "Pengalaman Kerja",
    resume_education: "Pendidikan",
    resume_download: "Unduh Resume",
    resume_no_cv: "CV belum diupload",
    resume_setup_name: "Isi nama di Pengaturan",
    resume_setup_bio: "Isi bio di Admin → Pengaturan",
    resume_no_work: "Belum ada pengalaman kerja. Tambahkan di Admin → Resume.",
    resume_no_edu: "Belum ada pendidikan. Tambahkan di Admin → Resume.",

    // Portfolio
    portfolio_label: "Arsip Pilihan",
    portfolio_heading_1: "Karya",
    portfolio_heading_2: "Terpilih.",
    portfolio_desc: "Proyek-proyek pilihan yang menunjukkan strategi, desain, dan gerak.",
    portfolio_entries: "Karya",
    portfolio_empty_title: "Karya Terpilih.",
    portfolio_empty_desc: "Belum ada karya. Tambahkan lewat Admin → Portfolio.",
    portfolio_view_detail: "Lihat Detail",

    // Skills
    skills_heading: "Kompetensi Utama",

    // Pricing
    pricing_label: "Kolaborasi",
    pricing_heading: "Model\nKerjasama.",
    pricing_desc: "Harga transparan yang disesuaikan untuk kreator independen dan agensi berkembang.",
    pricing_inquire: "Tanya Sekarang",
    pricing_favored: "Terfavorit ★",

    // Software
    software_heading: "Tools & Software",

    // Footer
    footer_ready: "Siap untuk",
    footer_create: "Berkolaborasi?",
    footer_desc: "Mari wujudkan sesuatu yang luar biasa bersama. Identitas brand baru, video sinematik, atau pengalaman web yang indah.",
    footer_cta: "MULAI PROYEK",
    footer_rights: "SEMUA HAK DILINDUNGI.",
  },
} as const;

type TranslationKey = keyof typeof translations.en;

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
}

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => translations.en[key],
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Force set "en" to local storage auto-translate
  useEffect(() => {
    localStorage.setItem("lang", "en");
    setLangState("en");
  }, []);

  const setLang = (l: Lang) => {
    // We lock it to EN for international purpose
    setLangState("en");
    localStorage.setItem("lang", "en");
  };

  // Always use English regardless
  const t = (key: TranslationKey): string => translations.en[key];

  return (
    <LangContext.Provider value={{ lang: "en", setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

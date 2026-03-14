"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Image as ImageIcon, Briefcase, FileText, Settings, Menu, X, User, Monitor } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profile, setProfile] = useState<any>({ name: "", avatar_url: "" });

  useEffect(() => {
    async function fetchProfile() {
      const { data } = await supabase.from("profile").select("name, avatar_url").limit(1).single();
      if (data) setProfile(data);
    }
    fetchProfile();
  }, []);

  const menu = [
    { name: "Dashboard", href: "/admin", icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: "Portfolio", href: "/admin/portfolio", icon: <ImageIcon className="h-5 w-5" /> },
    { name: "Resume/CV", href: "/admin/resume", icon: <FileText className="h-5 w-5" /> },
    { name: "Services & Pricing", href: "/admin/services", icon: <Briefcase className="h-5 w-5" /> },
    { name: "Software Tools", href: "/admin/software", icon: <Monitor className="h-5 w-5" /> },
    { name: "Settings & Profile", href: "/admin/profile", icon: <Settings className="h-5 w-5" /> },
  ];

  const initials = profile.name
    ? profile.name.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase()
    : "ME";

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-stone-800">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-violet-500/50 bg-stone-800 flex items-center justify-center shrink-0">
            {profile.avatar_url
              ? <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
              : <span className="text-xs font-bold text-stone-300">{initials}</span>
            }
          </div>
          <div>
            <p className="font-display font-bold text-sm tracking-tight text-stone-100">
              {profile.name || "ADMIN"}
            </p>
            <p className="text-xs text-violet-400 font-semibold">PANEL</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menu.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                isActive
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-100"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-stone-800 mt-auto">
        <Link href="/" target="_blank" className="flex justify-center w-full px-4 py-3 font-semibold text-sm border border-stone-700 rounded-xl hover:bg-stone-800 transition-colors text-stone-300 hover:text-white items-center gap-2">
          ↗ View Live Website
        </Link>
      </div>
    </>
  );

  return (
    <div className="flex flex-col md:flex-row h-screen bg-stone-950 overflow-hidden relative text-stone-100">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between bg-stone-900 border-b border-stone-800 p-4 z-40 relative">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-violet-500/40 bg-stone-800 flex items-center justify-center shrink-0">
            {profile.avatar_url
              ? <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
              : <span className="text-xs font-bold text-stone-300">{initials}</span>
            }
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-stone-100">
            {profile.name || "ADMIN"} <span className="text-violet-400 text-sm">PANEL</span>
          </span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 bg-stone-800 text-stone-300 rounded-lg border border-stone-700">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Overlay mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-64 bg-stone-900 border-r border-stone-800 flex-col h-screen shrink-0">
        <SidebarContent />
      </aside>

      {/* Sidebar Mobile (slide in) */}
      <aside className={`md:hidden w-64 bg-stone-900 border-r border-stone-800 flex flex-col fixed z-50 h-[calc(100vh-73px)] top-[73px] transition-transform duration-300 ease-in-out ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 w-full z-10 relative bg-stone-950">
        <div className="max-w-5xl mx-auto w-full pb-24 md:pb-8">
          {children}
        </div>
      </main>
    </div>
  );
}

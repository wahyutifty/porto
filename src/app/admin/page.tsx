"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Copy, Check, FileText, Image as ImageIcon, Briefcase, Loader2 } from "lucide-react";

export default function AdminDashboard() {
  const [copied, setCopied] = useState(false);
  const [envStatus, setEnvStatus] = useState<"connected" | "disconnected" | "checking">("checking");
  const [stats, setStats] = useState({ projects: 0, resume: 0, pricing: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkSupabase() {
       try {
         // Attempt to reach supabase public endpoint 
         // Without tables created, we just check if url is valid
         const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
         const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
         if (!url || !key || url.includes('your-project-id')) {
           setEnvStatus("disconnected");
           setIsLoading(false);
           return;
         }
         
         setEnvStatus("connected");

         // Fetch real statistics
         const [projRes, resumeRes, pricingRes] = await Promise.all([
           supabase.from("projects").select("id", { count: "exact", head: true }),
           supabase.from("experiences").select("id", { count: "exact", head: true }),
           supabase.from("services").select("id", { count: "exact", head: true }).eq("type", "pricing"),
         ]);
         
         setStats({
           projects: projRes.count || 0,
           resume: resumeRes.count || 0,
           pricing: pricingRes.count || 0
         });

       } catch (error) {
         setEnvStatus("disconnected");
       } finally {
         setIsLoading(false);
       }
    }
    checkSupabase();
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dbSchema = `
create table if not exists portfolio_items (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text not null,
  thumb text not null,
  is_video boolean default false,
  is_ig boolean default false,
  is_ui boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Welcome Back, Creator 👋</h1>
        <p className="text-stone-400 mt-2">Manage your creative portfolio items directly from the database.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <ImageIcon className="h-6 w-6" />
           </div>
           <div>
              <p className="text-sm text-stone-600 dark:text-stone-400 font-medium tracking-wide">Total Portfolio</p>
              <h3 className="text-3xl font-black text-stone-100 flex items-center gap-2">
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin opacity-50" /> : stats.projects}
              </h3>
           </div>
        </div>
        <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <FileText className="h-6 w-6" />
           </div>
           <div>
              <p className="text-sm text-stone-600 dark:text-stone-400 font-medium tracking-wide">Resume Items</p>
              <h3 className="text-3xl font-black text-stone-100 flex items-center gap-2">
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin opacity-50" /> : stats.resume}
              </h3>
           </div>
        </div>
        <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <Briefcase className="h-6 w-6" />
           </div>
           <div>
              <p className="text-sm text-stone-600 dark:text-stone-400 font-medium tracking-wide">Pricing Plans</p>
              <h3 className="text-3xl font-black text-stone-100 flex items-center gap-2">
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin opacity-50" /> : stats.pricing}
              </h3>
           </div>
        </div>
      </div>

      <div className="mt-12 p-8 rounded-3xl elegant-border bg-background shadow-sm border border-border">
         <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold font-display">Supabase Setup Guide</h2>
            <div className={`px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2 ${
               envStatus === 'connected' ? 'bg-green-100 text-green-700' : 
               envStatus === 'checking' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
            }`}>
               <span className={`w-2 h-2 rounded-full ${envStatus === 'connected' ? 'bg-green-500' : envStatus === 'checking' ? 'bg-yellow-500' : 'bg-red-500 animate-pulse'}`} />
               {envStatus === 'connected' ? 'Database Connected' : envStatus === 'checking' ? 'Checking...' : 'Database Not Configured'}
            </div>
         </div>

         {envStatus !== 'connected' && (
           <div className="space-y-4 text-stone-700 dark:text-foreground/80 mb-8 p-6 bg-red-500/10 rounded-xl border border-red-500/20">
             <h3 className="font-bold text-red-600 dark:text-red-400">Action Required: .env.local missing or invalid!</h3>
             <p>Please open <code className="bg-foreground/10 px-1 py-0.5 rounded">e:/kodingan/porto/.env.local</code> and fill in your Supabase credentials:</p>
             <ul className="list-disc ml-6 mt-2 space-y-1">
                <li><code>NEXT_PUBLIC_SUPABASE_URL</code></li>
                <li><code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
             </ul>
           </div>
         )}
         
         <p className="text-stone-400 mb-6 font-medium">
           Run this SQL query entirely inside your Supabase SQL Editor to instantly create the required table structure.
         </p>

         <div className="relative group">
            <button 
              onClick={() => copyToClipboard(dbSchema)}
              className="absolute top-4 right-4 p-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium border border-primary/20 backdrop-blur-md"
            >
               {copied ? <><Check className="h-4 w-4" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy SQL</>}
            </button>
            <pre className="bg-foreground text-background p-6 rounded-2xl overflow-x-auto text-sm font-mono leading-relaxed border border-border">
               {dbSchema}
            </pre>
         </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit2, Trash2, Save, X, Loader2, Briefcase, GraduationCap, Wrench } from "lucide-react";

const emptyExp = { type: "work", year_range: "", role_or_degree: "", company_or_school: "", description: "", sort_order: 0 };
const emptySkill = { type: "skill", name: "", sort_order: 0 };

export default function AdminResume() {
  const [tab, setTab] = useState<"exp" | "skill">("exp");

  // ── Experience state ──
  const [expItems, setExpItems] = useState<any[]>([]);
  const [expLoading, setExpLoading] = useState(true);
  const [expEditing, setExpEditing] = useState(false);
  const [expCurrent, setExpCurrent] = useState<any>(emptyExp);
  const [expSaving, setExpSaving] = useState(false);

  // ── Skill state ──
  const [skillItems, setSkillItems] = useState<any[]>([]);
  const [skillLoading, setSkillLoading] = useState(true);
  const [skillEditing, setSkillEditing] = useState(false);
  const [skillCurrent, setSkillCurrent] = useState<any>(emptySkill);
  const [skillSaving, setSkillSaving] = useState(false);

  useEffect(() => { fetchExp(); fetchSkills(); }, []);

  // ── Fetch ──
  const fetchExp = async () => {
    setExpLoading(true);
    try {
      const { data, error, count } = await supabase
        .from("experiences")
        .select("*", { count: "exact" });
      if (error) throw error;
      console.log("[DEBUG] experiences raw:", data, "count:", count);
      const sorted = (data || []).sort((a, b) => {
        if ((a.type || "") < (b.type || "")) return -1;
        if ((a.type || "") > (b.type || "")) return 1;
        return (a.sort_order || 0) - (b.sort_order || 0);
      });
      setExpItems(sorted);
    } catch (e: any) { alert("[ERROR experiences] " + e.message); }
    finally { setExpLoading(false); }
  };

  const fetchSkills = async () => {
    setSkillLoading(true);
    try {
      const { data, error, count } = await supabase
        .from("services")
        .select("*", { count: "exact" });
      if (error) throw error;
      console.log("[DEBUG] services raw:", data, "count:", count);
      // Filter client-side agar tidak bergantung nilai type di DB
      const skills = (data || []).filter(d => d.type === "skill" || d.type === null);
      const sorted = skills.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
      setSkillItems(sorted);
    } catch (e: any) { alert("[ERROR services] " + e.message); }
    finally { setSkillLoading(false); }
  };

  // ── Save Experience ──
  const handleSaveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    setExpSaving(true);
    try {
      if (expCurrent.id) {
        const { id, created_at, ...upd } = expCurrent;
        await supabase.from("experiences").update(upd).eq("id", id);
      } else {
        await supabase.from("experiences").insert([expCurrent]);
      }
      setExpEditing(false);
      setExpCurrent(emptyExp);
      fetchExp();
    } catch (e: any) { alert("Gagal menyimpan: " + e.message); }
    finally { setExpSaving(false); }
  };

  // ── Save Skill ──
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setSkillSaving(true);
    try {
      const payload = { ...skillCurrent, type: "skill" };
      if (skillCurrent.id) {
        const { id, created_at, ...upd } = payload;
        await supabase.from("services").update(upd).eq("id", id);
      } else {
        await supabase.from("services").insert([payload]);
      }
      setSkillEditing(false);
      setSkillCurrent(emptySkill);
      fetchSkills();
    } catch (e: any) { alert("Gagal menyimpan: " + e.message); }
    finally { setSkillSaving(false); }
  };

  const deleteExp = async (id: string) => {
    if (!confirm("Hapus item ini?")) return;
    await supabase.from("experiences").delete().eq("id", id);
    fetchExp();
  };

  const deleteSkill = async (id: string) => {
    if (!confirm("Hapus keahlian ini?")) return;
    await supabase.from("services").delete().eq("id", id);
    fetchSkills();
  };

  const workItems = expItems.filter(i => i.type === "work");
  const eduItems = expItems.filter(i => i.type === "education");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Resume & Keahlian</h1>
          <p className="text-stone-400 mt-2">Kelola riwayat kerja, pendidikan, dan keahlian yang ditampilkan di website.</p>
        </div>
        {tab === "exp" ? (
          <button onClick={() => { setExpCurrent(emptyExp); setExpEditing(true); }}
            className="bg-primary text-white flex items-center gap-2 px-6 py-3 rounded-xl hover:-translate-y-1 transition-transform font-semibold elegant-shadow-hover">
            <Plus className="h-5 w-5" /> Tambah Pengalaman
          </button>
        ) : (
          <button onClick={() => { setSkillCurrent(emptySkill); setSkillEditing(true); }}
            className="bg-primary text-white flex items-center gap-2 px-6 py-3 rounded-xl hover:-translate-y-1 transition-transform font-semibold elegant-shadow-hover">
            <Plus className="h-5 w-5" /> Tambah Keahlian
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-muted rounded-xl w-fit">
        <button onClick={() => setTab("exp")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === "exp" ? "bg-stone-900 shadow" : "text-stone-400 hover:text-foreground"}`}>
          <Briefcase className="h-4 w-4" /> Pengalaman & Pendidikan
        </button>
        <button onClick={() => setTab("skill")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === "skill" ? "bg-stone-900 shadow" : "text-stone-400 hover:text-foreground"}`}>
          <Wrench className="h-4 w-4" /> Keahlian / Skills
        </button>
      </div>

      {/* ── TAB: Experience ── */}
      {tab === "exp" && (
        <>
          {expEditing && (
            <div className="bg-stone-900 border border-stone-800 text-stone-100 p-8 rounded-3xl elegant-shadow relative">
              <button onClick={() => setExpEditing(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-muted"><X className="h-5 w-5" /></button>
              <h2 className="text-xl font-bold mb-6">{expCurrent.id ? "Edit Item" : "Tambah Item Baru"}</h2>
              <form onSubmit={handleSaveExp} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
                <div>
                  <label className="block text-sm font-semibold mb-2">Tipe</label>
                  <select value={expCurrent.type} onChange={(e) => setExpCurrent({ ...expCurrent, type: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none">
                    <option value="work">💼 Pengalaman Kerja</option>
                    <option value="education">🎓 Pendidikan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Rentang Tahun *</label>
                  <input type="text" required value={expCurrent.year_range} onChange={(e) => setExpCurrent({ ...expCurrent, year_range: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                    placeholder="e.g. 2022—2024 atau 2024—Sekarang" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">{expCurrent.type === "work" ? "Jabatan / Posisi" : "Jurusan / Gelar"} *</label>
                  <input type="text" required value={expCurrent.role_or_degree} onChange={(e) => setExpCurrent({ ...expCurrent, role_or_degree: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                    placeholder={expCurrent.type === "work" ? "e.g. Senior Video Editor" : "e.g. Desain Komunikasi Visual"} />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">{expCurrent.type === "work" ? "Nama Perusahaan" : "Nama Sekolah / Universitas"} *</label>
                  <input type="text" required value={expCurrent.company_or_school} onChange={(e) => setExpCurrent({ ...expCurrent, company_or_school: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                    placeholder={expCurrent.type === "work" ? "e.g. Creative Agency Ltd." : "e.g. Universitas Seni Rupa"} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Deskripsi (Opsional)</label>
                  <textarea rows={2} value={expCurrent.description || ""} onChange={(e) => setExpCurrent({ ...expCurrent, description: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none resize-none"
                    placeholder="Ceritakan sedikit tentang peran atau pencapaian Anda..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Urutan Tampil</label>
                  <input type="number" value={expCurrent.sort_order} onChange={(e) => setExpCurrent({ ...expCurrent, sort_order: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div className="flex items-end justify-end">
                  <button type="submit" disabled={expSaving}
                    className="bg-foreground text-background font-semibold px-8 py-3 rounded-xl flex items-center gap-2 hover:-translate-y-1 transition-transform">
                    {expSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {expSaving ? "Menyimpan..." : "Simpan"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {expLoading ? <div className="text-center py-10 text-stone-500">Memuat...</div> : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Briefcase className="h-5 w-5 text-primary" /> Pengalaman Kerja <span className="text-xs font-normal text-stone-500 bg-muted px-2 py-1 rounded-full">{workItems.length}</span></h2>
                <div className="space-y-3">
                  {workItems.length === 0 && <p className="text-stone-500 text-sm italic py-4 text-center border border-dashed border-border rounded-xl">Belum ada data.</p>}
                  {workItems.map(item => (
                    <div key={item.id} className="bg-stone-900 border border-stone-800 text-stone-100 p-5 rounded-2xl flex justify-between items-start gap-4 hover:bg-muted/20 transition-colors">
                      <div>
                        <p className="text-xs text-primary font-mono">{item.year_range}</p>
                        <p className="font-bold mt-1">{item.role_or_degree}</p>
                        <p className="text-sm text-stone-400">{item.company_or_school}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setExpCurrent(item); setExpEditing(true); }} className="p-2 border border-border rounded-lg text-primary hover:bg-primary/10"><Edit2 className="h-4 w-4" /></button>
                        <button onClick={() => deleteExp(item.id)} className="p-2 border border-border rounded-lg text-red-500 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><GraduationCap className="h-5 w-5 text-primary" /> Pendidikan <span className="text-xs font-normal text-stone-500 bg-muted px-2 py-1 rounded-full">{eduItems.length}</span></h2>
                <div className="space-y-3">
                  {eduItems.length === 0 && <p className="text-stone-500 text-sm italic py-4 text-center border border-dashed border-border rounded-xl">Belum ada data.</p>}
                  {eduItems.map(item => (
                    <div key={item.id} className="bg-stone-900 border border-stone-800 text-stone-100 p-5 rounded-2xl flex justify-between items-start gap-4 hover:bg-muted/20 transition-colors">
                      <div>
                        <p className="text-xs text-primary font-mono">{item.year_range}</p>
                        <p className="font-bold mt-1">{item.role_or_degree}</p>
                        <p className="text-sm text-stone-400">{item.company_or_school}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setExpCurrent(item); setExpEditing(true); }} className="p-2 border border-border rounded-lg text-primary hover:bg-primary/10"><Edit2 className="h-4 w-4" /></button>
                        <button onClick={() => deleteExp(item.id)} className="p-2 border border-border rounded-lg text-red-500 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ── TAB: Skills ── */}
      {tab === "skill" && (
        <>
          {skillEditing && (
            <div className="bg-stone-900 border border-stone-800 text-stone-100 p-8 rounded-3xl elegant-shadow relative">
              <button onClick={() => setSkillEditing(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-muted"><X className="h-5 w-5" /></button>
              <h2 className="text-xl font-bold mb-6">{skillCurrent.id ? "Edit Keahlian" : "Tambah Keahlian Baru"}</h2>
              <form onSubmit={handleSaveSkill} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nama Keahlian *</label>
                  <input type="text" required value={skillCurrent.name} onChange={(e) => setSkillCurrent({ ...skillCurrent, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                    placeholder="e.g. Adobe Premiere Pro" />
                </div>
                <div className="flex items-end">
                  <button type="submit" disabled={skillSaving}
                    className="bg-foreground text-background font-semibold px-8 py-3 rounded-xl flex items-center gap-2 hover:-translate-y-1 transition-transform w-full justify-center">
                    {skillSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {skillSaving ? "Menyimpan..." : "Simpan"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {skillLoading ? <div className="text-center py-10 text-stone-500">Memuat...</div> : (
            <div>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Wrench className="h-5 w-5 text-primary" /> Daftar Keahlian <span className="text-xs font-normal bg-muted px-2 py-1 rounded-full text-stone-500">{skillItems.length}</span></h2>
              <p className="text-sm text-stone-500 mb-4">Keahlian ini ditampilkan sebagai <strong>Core Competencies</strong> di website (bagian pills yang bisa di-drag).</p>
              <div className="flex flex-wrap gap-3">
                {skillItems.length === 0 && <p className="text-stone-500 text-sm italic py-4 px-6 border border-dashed border-border rounded-xl w-full text-center">Belum ada keahlian. Tambahkan item baru.</p>}
                {skillItems.map(skill => (
                  <div key={skill.id} className="flex items-center gap-2 bg-stone-900 border border-stone-800 text-stone-100 px-4 py-2.5 rounded-full hover:border-primary/50 transition-colors">
                    <span className="font-semibold text-sm">{skill.name}</span>
                    <button onClick={() => { setSkillCurrent(skill); setSkillEditing(true); }} className="text-primary hover:bg-primary/10 p-1 rounded-full"><Edit2 className="h-3 w-3" /></button>
                    <button onClick={() => deleteSkill(skill.id)} className="text-red-500 hover:bg-red-500/10 p-1 rounded-full"><Trash2 className="h-3 w-3" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit2, Trash2, Save, X, Loader2, Star } from "lucide-react";

const emptyPricing = {
  type: "pricing", name: "", price: "", description: "",
  features: [] as string[], button_text: "Hubungi Saya", is_popular: false, sort_order: 0
};

export default function AdminServices() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [current, setCurrent] = useState<any>(emptyPricing);
  const [saving, setSaving] = useState(false);
  const [featuresText, setFeaturesText] = useState("");

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data, error, count } = await supabase
        .from("services")
        .select("*", { count: "exact" });
      if (error) throw error;
      console.log("[DEBUG] services all rows:", data, "total count:", count);
      // Filter client-side: tampilkan yang type='pricing' atau type null
      const pricings = (data || []).filter(d => d.type === "pricing" || (!d.type && !d.skill));
      const sorted = pricings.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
      setItems(sorted);
    } catch (e: any) { alert("[ERROR services] " + e.message); }
    finally { setLoading(false); }
  };

  const openNew = () => {
    setCurrent({ ...emptyPricing });
    setFeaturesText("");
    setIsEditing(true);
  };

  const openEdit = (item: any) => {
    setCurrent(item);
    setFeaturesText((item.features || []).join("\n"));
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const saveData = {
        ...current,
        type: "pricing",
        features: featuresText.split("\n").map((f: string) => f.trim()).filter((f: string) => f.length > 0),
      };
      if (current.id) {
        const { id, created_at, ...upd } = saveData;
        await supabase.from("services").update(upd).eq("id", id);
      } else {
        await supabase.from("services").insert([saveData]);
      }
      setIsEditing(false);
      fetchItems();
    } catch (e: any) { alert("Gagal menyimpan: " + e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus paket harga ini?")) return;
    await supabase.from("services").delete().eq("id", id);
    fetchItems();
  };

  if (loading) return <div className="p-10 text-center font-bold">Memuat Data Layanan...</div>;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Services & Pricing</h1>
          <p className="text-stone-400 mt-2">Kelola paket harga layanan yang ditampilkan di website.</p>
        </div>
        <button onClick={openNew}
          className="bg-primary text-white flex items-center gap-2 px-6 py-3 rounded-xl hover:-translate-y-1 transition-transform font-semibold elegant-shadow-hover">
          <Plus className="h-5 w-5" /> Tambah Paket Harga
        </button>
      </div>

      {/* Form */}
      {isEditing && (
        <div className="bg-stone-900 border border-stone-800 text-stone-100 p-8 rounded-3xl elegant-shadow relative">
          <button onClick={() => setIsEditing(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-muted"><X className="h-5 w-5" /></button>
          <h2 className="text-xl font-bold mb-6">{current.id ? "Edit Paket Harga" : "Tambah Paket Harga Baru"}</h2>
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            <div>
              <label className="block text-sm font-semibold mb-2">Nama Paket *</label>
              <input type="text" required value={current.name} onChange={(e) => setCurrent({ ...current, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                placeholder="e.g. Starter Pack / Pro / Premium" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Harga *</label>
              <input type="text" required value={current.price || ""} onChange={(e) => setCurrent({ ...current, price: e.target.value })}
                className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                placeholder="e.g. Rp750.000 / $99 / Mulai dari Rp500rb" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Teks Tombol</label>
              <input type="text" value={current.button_text || ""} onChange={(e) => setCurrent({ ...current, button_text: e.target.value })}
                className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                placeholder="e.g. Pesan Sekarang / Hubungi Saya" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Urutan Tampil</label>
              <input type="number" value={current.sort_order} onChange={(e) => setCurrent({ ...current, sort_order: Number(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Deskripsi Singkat Paket</label>
              <input type="text" value={current.description || ""} onChange={(e) => setCurrent({ ...current, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none"
                placeholder="e.g. Cocok untuk konten media sosial bulanan" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Fitur yang Termasuk <span className="text-stone-500 font-normal">(satu fitur per baris)</span></label>
              <textarea rows={5} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none resize-none font-mono text-sm"
                placeholder={"Edit Video s/d 5 menit\nColor Grading\nSound Design\n2x Revisi\nDelivery 3 hari"} />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="is_popular" checked={current.is_popular || false}
                onChange={(e) => setCurrent({ ...current, is_popular: e.target.checked })}
                className="w-5 h-5 accent-primary rounded" />
              <label htmlFor="is_popular" className="font-semibold text-sm cursor-pointer flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> Tandai sebagai "Most Popular"
              </label>
            </div>
            <div className="flex items-end justify-end">
              <button type="submit" disabled={saving}
                className="bg-foreground text-background font-semibold px-8 py-3 rounded-xl flex items-center gap-2 hover:-translate-y-1 transition-transform">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {saving ? "Menyimpan..." : "Simpan Paket"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pricing Cards */}
      <div>
        <h2 className="text-lg font-bold mb-4">💰 Daftar Paket Harga <span className="text-xs font-normal text-stone-500 bg-muted px-2 py-1 rounded-full ml-1">{items.length} paket</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.length === 0 && (
            <div className="col-span-3 text-center py-16 border border-dashed border-border rounded-2xl">
              <p className="text-stone-500 text-sm italic">Belum ada paket harga.</p>
              <button onClick={openNew} className="mt-4 text-primary text-sm font-semibold hover:underline">+ Tambah paket pertama</button>
            </div>
          )}
          {items.map((plan) => (
            <div key={plan.id}
              className={`bg-zinc-900 border ${plan.is_popular ? "border-primary ring-2 ring-primary/20" : "border-border"} p-6 rounded-2xl relative flex flex-col`}>
              {plan.is_popular && (
                <span className="absolute top-4 right-4 bg-primary text-white text-xs font-bold py-1 px-3 rounded-full flex items-center gap-1">
                  <Star className="h-3 w-3 fill-white" /> Popular
                </span>
              )}
              <p className="text-3xl font-black font-display text-foreground">{plan.price}</p>
              <p className="font-bold text-lg mt-1">{plan.name}</p>
              {plan.description && <p className="text-xs text-stone-400 mt-1.5">{plan.description}</p>}
              <ul className="mt-4 space-y-1.5 flex-1">
                {(plan.features || []).map((f: string, i: number) => (
                  <li key={i} className="text-sm text-stone-400 flex items-center gap-2">
                    <span className="text-primary font-bold text-xs">✓</span> {f}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2 mt-5 pt-4 border-t border-border">
                <button onClick={() => openEdit(plan)} className="flex-1 flex items-center justify-center gap-1 text-xs p-2.5 border border-border rounded-lg text-primary hover:bg-primary/10 transition-colors font-semibold"><Edit2 className="h-3.5 w-3.5" /> Edit</button>
                <button onClick={() => handleDelete(plan.id)} className="flex-1 flex items-center justify-center gap-1 text-xs p-2.5 border border-border rounded-lg text-red-500 hover:bg-red-500/10 transition-colors font-semibold"><Trash2 className="h-3.5 w-3.5" /> Hapus</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

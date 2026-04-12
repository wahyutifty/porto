"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit2, Trash2, Save, X, Loader2, Star, Quote } from "lucide-react";

const emptyItem = { name: "", role: "", text: "", rating: 5 };

export default function AdminTestimonials() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [current, setCurrent] = useState<any>(emptyItem);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      setItems(data || []);
    } catch (e: any) {
      alert("[ERROR] " + e.message);
    } finally { setLoading(false); }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!current.name || !current.text) { alert("Nama dan isi testimoni wajib diisi!"); return; }
    setSaving(true);
    try {
      if (current.id) {
        const { id, created_at, ...upd } = current;
        await supabase.from("testimonials").update(upd).eq("id", id);
      } else {
        await supabase.from("testimonials").insert([current]);
      }
      setIsEditing(false);
      setCurrent(emptyItem);
      fetchItems();
    } catch (e: any) {
      alert("Gagal menyimpan: " + e.message);
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus testimoni ini?")) return;
    await supabase.from("testimonials").delete().eq("id", id);
    fetchItems();
  };

  if (loading) return <div className="p-10 text-center text-stone-400">Loading testimonials...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-stone-100 italic">Client Feedbacks</h1>
          <p className="text-stone-400 mt-1">Manage what your clients say about your work.</p>
        </div>
        <button
          onClick={() => { setCurrent(emptyItem); setIsEditing(true); }}
          className="bg-violet-600 hover:bg-violet-500 text-white flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-semibold"
        >
          <Plus className="h-5 w-5" /> Add Testimonial
        </button>
      </div>

      {isEditing && (
        <div className="bg-stone-900 border border-stone-800 p-8 rounded-3xl relative">
          <button onClick={() => setIsEditing(false)} className="absolute top-5 right-5 text-stone-500 hover:text-stone-300">
            <X className="h-6 w-6" />
          </button>
          <h2 className="text-xl font-bold mb-6 text-stone-100">{current.id ? "Edit Testimonial" : "New Testimonial"}</h2>
          <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Client Name</label>
                <input type="text" value={current.name} onChange={e => setCurrent({...current, name: e.target.value})}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100" placeholder="e.g. John Doe" />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Role / Company</label>
                <input type="text" value={current.role} onChange={e => setCurrent({...current, role: e.target.value})}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100" placeholder="e.g. CEO at BrandX" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Rating (1-5)</label>
              <div className="flex gap-2">
                {[1,2,3,4,5].map(star => (
                  <button key={star} type="button" onClick={() => setCurrent({...current, rating: star})}
                    className={`p-2 rounded-lg border transition-colors ${current.rating >= star ? "bg-yellow-500/20 border-yellow-500/40 text-yellow-500" : "bg-stone-950 border-stone-800 text-stone-600"}`}>
                    <Star className={`h-5 w-5 ${current.rating >= star ? "fill-yellow-500" : ""}`} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Testimonial Text</label>
              <textarea rows={4} value={current.text} onChange={e => setCurrent({...current, text: e.target.value})}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100" placeholder="What did they say?" />
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={saving} className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-3 rounded-xl flex items-center gap-2">
                {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                Save Testimonial
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-stone-900 border border-stone-800 p-6 rounded-2xl group relative">
            <Quote className="h-8 w-8 text-violet-500/20 mb-4" />
            <p className="text-stone-300 italic mb-4 leading-relaxed">"{item.text}"</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-stone-100 uppercase text-sm tracking-widest">{item.name}</p>
                <p className="text-xs text-stone-500">{item.role}</p>
                <div className="flex gap-0.5 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < item.rating ? "text-yellow-500 fill-yellow-500" : "text-stone-700"}`} />
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setCurrent(item); setIsEditing(true); }} className="p-2 rounded-lg bg-stone-800 text-stone-400 hover:text-white transition-colors">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg bg-stone-800 text-stone-400 hover:text-red-400 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

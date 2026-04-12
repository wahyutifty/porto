"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit2, Trash2, Save, X, Loader2, HelpCircle } from "lucide-react";

const emptyItem = { question: "", answer: "", sort_order: 0 };

export default function AdminFaqs() {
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
        .from("faqs")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      setItems(data || []);
    } catch (e: any) {
      alert("[ERROR] " + e.message);
    } finally { setLoading(false); }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!current.question || !current.answer) { alert("Pertanyaan dan jawaban wajib diisi!"); return; }
    setSaving(true);
    try {
      if (current.id) {
        const { id, created_at, ...upd } = current;
        await supabase.from("faqs").update(upd).eq("id", id);
      } else {
        await supabase.from("faqs").insert([current]);
      }
      setIsEditing(false);
      setCurrent(emptyItem);
      fetchItems();
    } catch (e: any) {
      alert("Gagal menyimpan: " + e.message);
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus FAQ ini?")) return;
    await supabase.from("faqs").delete().eq("id", id);
    fetchItems();
  };

  if (loading) return <div className="p-10 text-center text-stone-400">Loading FAQs...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-stone-100 italic">Common Questions</h1>
          <p className="text-stone-400 mt-1">Manage the FAQ section of your landing page.</p>
        </div>
        <button
          onClick={() => { setCurrent({...emptyItem, sort_order: items.length}); setIsEditing(true); }}
          className="bg-violet-600 hover:bg-violet-500 text-white flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-semibold"
        >
          <Plus className="h-5 w-5" /> Add New FAQ
        </button>
      </div>

      {isEditing && (
        <div className="bg-stone-900 border border-stone-800 p-8 rounded-3xl relative">
          <button onClick={() => setIsEditing(false)} className="absolute top-5 right-5 text-stone-500 hover:text-stone-300">
            <X className="h-6 w-6" />
          </button>
          <h2 className="text-xl font-bold mb-6 text-stone-100">{current.id ? "Edit FAQ" : "New FAQ Entry"}</h2>
          <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Question</label>
              <input type="text" value={current.question} onChange={e => setCurrent({...current, question: e.target.value})}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100" placeholder="e.g. How long does a project take?" />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Order</label>
              <input type="number" value={current.sort_order} onChange={e => setCurrent({...current, sort_order: Number(e.target.value)})}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100" />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Answer</label>
              <textarea rows={4} value={current.answer} onChange={e => setCurrent({...current, answer: e.target.value})}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100" placeholder="Provide a detailed answer..." />
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={saving} className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-3 rounded-xl flex items-center gap-2">
                {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                Save FAQ
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="bg-stone-900 border border-stone-800 p-6 rounded-2xl flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0">
               <HelpCircle className="h-5 w-5 text-violet-500" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-stone-100 tracking-tight">{item.question}</h3>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setCurrent(item); setIsEditing(true); }} className="p-1.5 rounded-lg bg-stone-800 text-stone-400 hover:text-white transition-colors">
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-lg bg-stone-800 text-stone-400 hover:text-red-400 transition-colors">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed">{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit2, Trash2, Save, X, Loader2, Upload, Monitor } from "lucide-react";

const emptySoftware = { name: "", logo_url: "", sort_order: 0 };

export default function AdminSoftwareTools() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [current, setCurrent] = useState<any>(emptySoftware);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("software_tools")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      setItems(data || []);
    } catch (e: any) {
      alert("[ERROR] " + e.message);
    } finally { setLoading(false); }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `tool_${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from("portfolio_media")
        .upload(fileName, file, { upsert: true });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("portfolio_media").getPublicUrl(fileName);
      setCurrent((prev: any) => ({ ...prev, logo_url: data.publicUrl }));
    } catch (error: any) {
      alert(`Gagal upload logo: ${error.message}`);
    } finally { setUploadingLogo(false); }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!current.name.trim()) { alert("Nama software wajib diisi!"); return; }
    setSaving(true);
    try {
      if (current.id) {
        const { id, created_at, ...upd } = current;
        await supabase.from("software_tools").update(upd).eq("id", id);
      } else {
        await supabase.from("software_tools").insert([current]);
      }
      setIsEditing(false);
      setCurrent(emptySoftware);
      fetchItems();
    } catch (e: any) {
      alert("Gagal menyimpan: " + e.message);
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus software ini?")) return;
    await supabase.from("software_tools").delete().eq("id", id);
    fetchItems();
  };

  if (loading) return <div className="p-10 text-center text-stone-400">Memuat data software...</div>;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-stone-100">Software & Tools</h1>
          <p className="text-stone-400 mt-2 text-sm">
            Kelola daftar software/tools yang ditampilkan di bawah marquee pada website utama.
          </p>
        </div>
        <button
          onClick={() => { setCurrent({ ...emptySoftware, sort_order: items.length }); setIsEditing(true); }}
          className="bg-violet-600 hover:bg-violet-500 text-white flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-semibold text-sm"
        >
          <Plus className="h-5 w-5" /> Tambah Software
        </button>
      </div>


      {/* Edit Form */}
      {isEditing && (
        <div className="bg-stone-900 border border-stone-800 p-8 rounded-3xl relative text-stone-100">
          <button onClick={() => { setIsEditing(false); setCurrent(emptySoftware); }}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-stone-800 transition-colors">
            <X className="h-5 w-5" />
          </button>
          <h2 className="text-xl font-bold mb-6">{current.id ? "Edit Software" : "Tambah Software Baru"}</h2>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            {/* Nama */}
            <div>
              <label className="admin-label">Nama Software *</label>
              <input
                type="text" required value={current.name}
                onChange={(e) => setCurrent({ ...current, name: e.target.value })}
                className="admin-input"
                placeholder="e.g. Adobe Premiere Pro"
              />
            </div>

            {/* Urutan */}
            <div>
              <label className="admin-label">Urutan Tampil</label>
              <input
                type="number" value={current.sort_order}
                onChange={(e) => setCurrent({ ...current, sort_order: Number(e.target.value) })}
                className="admin-input"
              />
            </div>

            {/* Logo Upload */}
            <div className="md:col-span-2">
              <label className="admin-label">Logo / Icon Software</label>
              <div className="flex items-center gap-4">
                {/* Preview */}
                <div className="w-16 h-16 rounded-2xl bg-stone-800 border border-stone-700 flex items-center justify-center overflow-hidden shrink-0">
                  {current.logo_url ? (
                    <img src={current.logo_url} alt="Logo" className="w-full h-full object-contain p-1" />
                  ) : (
                    <Monitor className="w-6 h-6 text-stone-600" />
                  )}
                </div>
                {/* Upload button */}
                <label className="flex-1 cursor-pointer bg-stone-800 hover:bg-stone-700 text-stone-200 px-4 py-3 rounded-xl border border-stone-700 flex items-center justify-center gap-2 transition-colors">
                  {uploadingLogo ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span className="text-sm font-semibold">
                    {uploadingLogo ? "Mengunggah..." : current.logo_url ? "Ganti Logo" : "Upload Logo (PNG/SVG/WebP)"}
                  </span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </label>
              </div>
              {current.logo_url && (
                <p className="text-xs text-green-400 font-semibold mt-2">✓ Logo siap</p>
              )}
            </div>

            {/* Save button */}
            <div className="md:col-span-2 flex justify-end">
              <button type="submit" disabled={saving}
                className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition-all disabled:opacity-50">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {saving ? "Menyimpan..." : "Simpan Software"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tool Grid */}
      <div>
        <h2 className="text-base font-bold text-stone-300 mb-4 flex items-center gap-2">
          <Monitor className="w-4 h-4 text-violet-400" />
          Daftar Software
          <span className="text-xs font-normal bg-stone-800 px-2 py-1 rounded-full text-stone-400 ml-1">{items.length} item</span>
        </h2>

        {items.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-stone-800 rounded-2xl">
            <Monitor className="w-10 h-10 text-stone-700 mx-auto mb-3" />
            <p className="text-stone-500 text-sm italic">Belum ada software. Klik "Tambah Software" untuk mulai.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {items.map((tool) => (
              <div key={tool.id}
                className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex flex-col items-center gap-3 hover:border-stone-600 transition-colors group">
                {/* Logo */}
                <div className="w-14 h-14 rounded-xl bg-stone-800 border border-stone-700 flex items-center justify-center overflow-hidden">
                  {tool.logo_url ? (
                    <img src={tool.logo_url} alt={tool.name} className="w-full h-full object-contain p-1" />
                  ) : (
                    <span className="text-xl font-black text-stone-600 font-display">
                      {tool.name?.[0]?.toUpperCase()}
                    </span>
                  )}
                </div>
                {/* Name */}
                <p className="text-xs font-semibold text-stone-300 text-center leading-tight">{tool.name}</p>
                <p className="text-[10px] text-stone-600">#{tool.sort_order}</p>
                {/* Actions */}
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setCurrent(tool); setIsEditing(true); }}
                    className="p-1.5 rounded-lg bg-stone-800 text-violet-400 hover:bg-stone-700 transition-colors">
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(tool.id)}
                    className="p-1.5 rounded-lg bg-stone-800 text-red-400 hover:bg-stone-700 transition-colors">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

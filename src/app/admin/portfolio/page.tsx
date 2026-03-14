"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit2, Trash2, Save, X, ExternalLink, Image as ImageIcon, Monitor, Smartphone, LayoutGrid, Type, Upload, Loader2, Tag } from "lucide-react";
import Link from "next/link";

export default function AdminPortfolio() {
  const [items, setItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [addingCategory, setAddingCategory] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);

  useEffect(() => {
    fetchItems();
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      // Ambil kategori dari Core Competencies (services type=skill atau null)
      const { data } = await supabase.from("services").select("name").or('type.eq.skill,type.is.null').order("sort_order");
      if (data) setCategories(data.map((c: any) => c.name));
    } catch (_) {}
  };

  const handleAddCategory = async () => {
    const name = newCategoryName.trim();
    if (!name) return;
    setAddingCategory(true);
    try {
      // Masukkan ke Core Competencies
      await supabase.from("services").insert([{ name, type: "skill", sort_order: categories.length }]);
      setCategories(prev => [...prev, name]);
      setNewCategoryName("");
    } catch (e: any) {
      alert("Gagal menambah kategori: " + e.message);
    } finally { setAddingCategory(false); }
  };

  const handleDeleteCategory = async (name: string) => {
    try {
      const { error } = await supabase.from("services").delete().eq("name", name).or("type.eq.skill,type.is.null");
      if (error) throw error;
      setCategories(prev => prev.filter(c => c !== name));
    } catch (e: any) {
      alert("Gagal menghapus kategori: " + e.message);
    }
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      setItems(data || []);
    } catch (e: any) {
      console.error("Gagal mengambil data:", e.message);
      alert("Gagal mengambil data. Pastikan tabel 'projects' sudah terbuat di Supabase.");
    } finally { setLoading(false); }
  };

  const handleEdit = (item: any) => { setCurrentItem(item); setIsEditing(true); };

  const handleDelete = async (id: number | string) => {
    if (confirm("Apakah Anda yakin ingin menghapus karya ini?")) {
      await supabase.from("projects").delete().eq("id", id);
      fetchItems();
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentItem.title || !currentItem.category) { alert("Judul dan Kategori wajib diisi!"); return; }
    try {
      if (currentItem.id && typeof currentItem.id === "string") {
        const { id, created_at, ...updateData } = currentItem;
        await supabase.from("projects").update(updateData).eq("id", id);
      } else {
        await supabase.from("projects").insert([currentItem]);
      }
      setIsEditing(false);
      setCurrentItem(null);
      fetchItems();
    } catch (e: any) {
      alert("Gagal menyimpan: " + e.message);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "thumbnail_url" | "media_url") => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (field === "thumbnail_url") setUploadingImage(true);
    else setUploadingMedia(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("portfolio_media").upload(fileName, file);
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("portfolio_media").getPublicUrl(fileName);
      setCurrentItem((prev: any) => ({ ...prev, [field]: data.publicUrl }));
    } catch (error: any) {
      alert(`Gagal mengupload: ${error.message}\n\nPastikan bucket 'portfolio_media' sudah dibuat dan berstatus Public di Supabase Storage.`);
    } finally {
      if (field === "thumbnail_url") setUploadingImage(false);
      else setUploadingMedia(false);
    }
  };

  // Tentukan apakah media type butuh upload file atau input URL
  const isUploadType = (mt: string) => ["image", "video", "document"].includes(mt);
  const isUrlType = (mt: string) => ["youtube_embed", "link"].includes(mt);

  if (loading) return <div className="p-10 font-bold text-center">Memuat Data Database...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold">Portfolio Mastery</h1>
          <p className="text-stone-400 mt-2">Atur hasil karyamu secara dinamis dan fleksibel.</p>
        </div>
        <button
          onClick={() => {
            setCurrentItem({ title: "", category: "", description: "", media_type: "image", frame_type: "clean_minimal", thumbnail_url: "", media_url: "", action_text: "", action_link: "" });
            setIsEditing(true);
          }}
          className="bg-primary text-white flex items-center gap-2 px-6 py-3 rounded-xl elegant-shadow-hover transition-transform hover:-translate-y-1 font-semibold"
        >
          <Plus className="h-5 w-5" /> Tambah Karya Baru
        </button>
      </div>

      {/* Panel Kelola Kategori */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 text-stone-100">
        <h2 className="text-base font-bold mb-2 flex items-center gap-2"><Tag className="w-4 h-4 text-primary" /> Kategori tersinkronisasi dengan Core Competencies</h2>
        <p className="text-sm text-stone-400 mb-4">
          Pilihan kategori di bawah ini diambil otomatis dari <strong>Core Competencies</strong>. 
          Anda juga bisa mengelolanya secara lengkap di menu <Link href="/admin/resume" className="text-primary hover:underline font-semibold">Resume &amp; Keahlian</Link>.
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.length === 0 && (
            <p className="text-sm text-stone-500 italic">Belum ada kategori. Tambahkan di sini atau di menu Resume.</p>
          )}
          {categories.map(cat => (
            <div key={cat} className="flex items-center gap-1.5 bg-muted border border-border rounded-full px-3 py-1.5">
              <span className="text-sm font-semibold">{cat}</span>
              <button
                type="button"
                onClick={async () => {
                  if (!confirm(`Hapus kategori "${cat}"? Karya yang sudah pakai kategori ini tidak akan hilang, hanya pilihan kategorinya.`)) return;
                  await handleDeleteCategory(cat);
                }}
                className="ml-1 text-stone-500 dark:text-foreground/30 hover:text-red-500 transition-colors rounded-full"
                title="Hapus kategori ini"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2 max-w-sm">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddCategory())}
            placeholder="Nama kategori baru..."
            className="flex-1 px-3 py-2 text-sm rounded-lg admin-input focus:ring-1 focus:ring-primary outline-none"
          />
          <button
            type="button"
            onClick={handleAddCategory}
            disabled={addingCategory || !newCategoryName.trim()}
            className="px-4 py-2 text-sm bg-primary text-white rounded-lg font-semibold hover:bg-primary/80 transition-colors disabled:opacity-50 flex items-center gap-1"
          >
            {addingCategory ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Tambah
          </button>
        </div>
      </div>

      {isEditing && currentItem ? (
        <div className="bg-stone-900 border border-stone-800 p-8 rounded-3xl elegant-shadow relative text-stone-100">
          <button onClick={() => setIsEditing(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-stone-800 transition-colors">
            <X className="h-5 w-5" />
          </button>
          <h2 className="text-2xl font-display font-bold mb-6">{currentItem.id ? "Edit Karya" : "Buat Karya Baru"}</h2>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
            {/* ░░ KOLOM KIRI ░░ */}
            <div className="space-y-5">

              {/* Judul */}
              <div>
                <label className="block text-sm font-semibold mb-2">Judul Karya *</label>
                <input type="text" required value={currentItem.title || ""}
                  onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none transition-all"
                  placeholder="e.g. Cinematic Showreel 2026" />
              </div>

              {/* Kategori Dropdown */}
              <div>
                <label className="block text-sm font-semibold mb-2">Kategori *</label>
                <select required value={currentItem.category || ""}
                  onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none transition-all">
                  <option value="" disabled>— Pilih Kategori —</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                {/* Tambah kategori baru inline */}
                <div className="flex gap-2 mt-2">
                  <input type="text" value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddCategory())}
                    placeholder="+ Ketik kategori baru lalu klik tag..."
                    className="flex-1 px-3 py-2 text-sm rounded-lg border border-border bg-background focus:ring-1 focus:ring-primary outline-none" />
                  <button type="button" onClick={handleAddCategory} disabled={addingCategory || !newCategoryName.trim()}
                    className="px-3 py-2 text-sm bg-primary/10 text-primary rounded-lg border border-primary/20 hover:bg-primary/20 transition-colors disabled:opacity-50">
                    {addingCategory ? <Loader2 className="w-4 h-4 animate-spin" /> : <Tag className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Deskripsi */}
              <div>
                <label className="block text-sm font-semibold mb-2">Deskripsi Pendek</label>
                <textarea rows={3} value={currentItem.description || ""}
                  onChange={(e) => setCurrentItem({ ...currentItem, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                  placeholder="Jelaskan sedikit tentang project ini..."></textarea>
              </div>

              {/* Tipe Media */}
              <div>
                <label className="block text-sm font-semibold mb-2">Tipe Media Utama</label>
                <select value={currentItem.media_type || "image"}
                  onChange={(e) => setCurrentItem({ ...currentItem, media_type: e.target.value, media_url: "" })}
                  className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none transition-all">
                  <option value="image">Gambar / Foto (Upload)</option>
                  <option value="video">Video MP4 (Upload)</option>
                  <option value="youtube_embed">YouTube (Paste Link)</option>
                  <option value="document">Dokumen / PDF (Upload)</option>
                  <option value="link">Tautan Eksternal (Paste URL)</option>
                  <option value="none">Tidak ada media</option>
                </select>
              </div>

              {/* Media Input — Adaptif berdasarkan media_type */}
              {currentItem.media_type !== "none" && (
                <div>
                  {isUploadType(currentItem.media_type || "image") && (
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        {currentItem.media_type === "image" ? "Upload Gambar Utama" :
                         currentItem.media_type === "video" ? "Upload File Video (MP4/MOV)" :
                         "Upload Dokumen (PDF/DOC)"}
                      </label>
                      <label className="cursor-pointer bg-stone-800 hover:bg-stone-700 text-stone-100 px-4 py-3 w-full rounded-xl border border-stone-700 flex justify-center items-center gap-2 transition-colors">
                        {uploadingMedia ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        <span className="text-sm font-semibold">{uploadingMedia ? "Mengunggah..." : "Klik untuk Pilih File"}</span>
                        <input type="file"
                          accept={currentItem.media_type === "image" ? "image/*" : currentItem.media_type === "video" ? "video/*" : ".pdf,.doc,.docx"}
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, "media_url")} />
                      </label>
                      {currentItem.media_url && <p className="text-xs text-green-600 font-semibold mt-2">File siap digunakan</p>}
                    </div>
                  )}
                  {isUrlType(currentItem.media_type) && (
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        {currentItem.media_type === "youtube_embed" ? "Paste Link YouTube" : "Paste URL Tautan Eksternal"}
                      </label>
                      <input type="url" value={currentItem.media_url || ""}
                        onChange={(e) => setCurrentItem({ ...currentItem, media_url: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl admin-input focus:ring-2 focus:ring-primary outline-none transition-all"
                        placeholder={currentItem.media_type === "youtube_embed" ? "https://youtube.com/watch?v=..." : "https://..."} />
                    </div>
                  )}
                </div>
              )}

              {/* Thumbnail */}
              <div>
                <label className="block text-sm font-semibold mb-2">Thumbnail / Cover Gambar (Wajib)</label>
                <label className="cursor-pointer bg-stone-800 hover:bg-stone-700 text-stone-100 px-4 py-3 w-full rounded-xl border border-stone-700 flex justify-center items-center gap-2 transition-colors">
                  {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span className="text-sm font-semibold">{uploadingImage ? "Mengunggah Thumbnail..." : "Upload Thumbnail (Gambar)"}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "thumbnail_url")} />
                </label>
                {currentItem.thumbnail_url && (
                  <div className="mt-3 w-32 h-20 rounded-lg overflow-hidden border border-border">
                    <img src={currentItem.thumbnail_url} alt="Thumbnail" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            {/* ░░ KOLOM KANAN ░░ */}
            <div className="space-y-5">
              {/* Frame Type */}
              <div>
                <label className="block text-sm font-semibold mb-2">Gaya Frame / Pembungkus Layout</label>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { val: "clean_minimal", icon: <ImageIcon className="w-4 h-4" />, label: "Clean / Minimal", desc: "Kotak polos. Cocok untuk gambar, foto, atau karya umum." },
                    { val: "video_player", icon: <Type className="w-4 h-4" />, label: "Video Player", desc: "Frame player cinema. Khusus untuk project video / YouTube." },
                    { val: "desktop_browser", icon: <Monitor className="w-4 h-4" />, label: "Web Browser", desc: "Frame browser MacOS. Bagus untuk Web / UI Design." },
                    { val: "mobile_mockup", icon: <Smartphone className="w-4 h-4" />, label: "Mobile Mockup", desc: "Frame bezel HP. Bagus untuk APK / Mobile UI." },
                    { val: "square_feed", icon: <LayoutGrid className="w-4 h-4" />, label: "Instagram / Grid Feed", desc: "Kotak persegi dengan UI Instagram. Bagus untuk Social Media." },
                    { val: "document_reader", icon: <Type className="w-4 h-4" />, label: "Document / Text Mode", desc: "Fokus tipografi. Bagus untuk Script / Copywriting." },
                  ].map((f) => (
                    <label key={f.val}
                      className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${currentItem.frame_type === f.val ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border hover:bg-muted/50"}`}>
                      <input type="radio" className="mt-1" checked={currentItem.frame_type === f.val}
                        onChange={() => setCurrentItem({ ...currentItem, frame_type: f.val })} />
                      <div>
                        <p className="font-semibold flex items-center gap-2">{f.icon} {f.label}</p>
                        <p className="text-xs text-stone-400 mt-1">{f.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-stone-800/30 p-5 rounded-2xl border border-stone-800">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><ExternalLink className="w-4 h-4" /> Tombol Aksi Tambahan (Opsional)</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold mb-2">Teks Tombol</label>
                    <input type="text" value={currentItem.action_text || ""}
                      onChange={(e) => setCurrentItem({ ...currentItem, action_text: e.target.value })}
                      className="w-full px-4 py-2 text-sm rounded-lg admin-input focus:ring-2 focus:ring-primary outline-none transition-all"
                      placeholder="e.g. Download File / Kunjungi Figma" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-2">URL Tujuan</label>
                    <input type="text" value={currentItem.action_link || ""}
                      onChange={(e) => setCurrentItem({ ...currentItem, action_link: e.target.value })}
                      className="w-full px-4 py-2 text-sm rounded-lg admin-input focus:ring-2 focus:ring-primary outline-none transition-all"
                      placeholder="https://..." />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button type="submit"
                  className="bg-foreground text-background font-semibold px-8 py-4 rounded-xl flex items-center gap-2 elegant-shadow-hover transition-transform hover:-translate-y-1">
                  <Save className="h-5 w-5" /> Simpan Mahakarya
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-stone-900 border border-stone-800 rounded-3xl elegant-shadow overflow-hidden text-stone-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-stone-800 text-stone-100 uppercase tracking-widest text-xs font-semibold">
                  <th className="p-6">Project Title</th>
                  <th className="p-6">Category</th>
                  <th className="p-6">Frame UI</th>
                  <th className="p-6">Media File</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-800/50 transition-colors">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        {item.thumbnail_url
                          ? <div className="w-10 h-10 rounded-md bg-muted overflow-hidden shrink-0 border border-border"><img src={item.thumbnail_url} className="w-full h-full object-cover" alt="" /></div>
                          : <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center shrink-0 border border-border text-xs text-stone-500">No img</div>}
                        <div>
                          <div className="font-bold">{item.title}</div>
                          <div className="text-xs text-stone-500 mt-1">{item.media_type}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/20">{item.category}</span>
                    </td>
                    <td className="p-6">
                      <span className="font-mono text-xs opacity-70 bg-muted px-2 py-1 rounded">{item.frame_type || "clean_minimal"}</span>
                    </td>
                    <td className="p-6">
                      {item.media_url
                        ? <span className="text-xs text-green-600 bg-green-500/10 px-2 py-1 rounded font-semibold border border-green-500/20">Uploaded</span>
                        : <span className="text-stone-500 dark:text-foreground/30 text-xs italic">-</span>}
                    </td>
                    <td className="p-6 flex justify-end gap-3 text-right">
                      <button onClick={() => handleEdit(item)} className="p-2 border border-border rounded-lg text-primary hover:bg-primary/10 transition-colors"><Edit2 className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(item.id)} className="p-2 border border-border rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"><Trash2 className="h-4 w-4" /></button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-stone-500 font-medium text-lg">
                      Belum ada karya. <br /><span className="text-sm opacity-70">Tekan "Tambah Karya Baru" untuk memulai.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

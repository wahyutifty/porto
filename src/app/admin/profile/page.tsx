"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Save, Upload, Loader2, User } from "lucide-react";

export default function AdminSettings() {
  const [profile, setProfile] = useState<any>({
    name: "", profession: "", tagline: "", bio: "",
    availability_status: "", photo_url: "", avatar_url: "", cv_url: "", whatsapp_number: "",
    instagram: "", twitter: "", github: "", linkedin: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { fetchProfile(); }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      // Ambil baris pertama saja (tidak hardcode id=1)
      const { data, error } = await supabase.from("profile").select("*").limit(1).single();
      if (error) throw error;
      if (data) setProfile(data);
    } catch (e: any) {
      // Jika belum ada data, biarkan form kosong
      console.warn("Profil belum ada atau gagal dimuat:", e.message);
    } finally { setLoading(false); }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { id, created_at, updated_at, ...updateData } = profile;
      if (id) {
        // Update baris yang sudah ada
        const { error } = await supabase.from("profile").update({ ...updateData, updated_at: new Date().toISOString() }).eq("id", id);
        if (error) throw error;
      } else {
        // Insert baris baru jika belum ada
        const { data, error } = await supabase.from("profile").insert([updateData]).select().single();
        if (error) throw error;
        if (data) setProfile(data);
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e: any) {
      alert("Gagal menyimpan: " + e.message);
    } finally { setSaving(false); }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "photo_url" | "cv_url" | "avatar_url") => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (field === "photo_url") setUploadingPhoto(true);
    else if (field === "avatar_url") setUploadingAvatar(true);
    else setUploadingCv(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${field}_${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("portfolio_media").upload(fileName, file, { upsert: true });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("portfolio_media").getPublicUrl(fileName);
      setProfile((prev: any) => ({ ...prev, [field]: data.publicUrl }));
    } catch (error: any) {
      alert(`Gagal upload: ${error.message}\n\nPastikan bucket 'portfolio_media' sudah dibuat dan berstatus Public di Supabase Storage.`);
    } finally {
      if (field === "photo_url") setUploadingPhoto(false);
      else if (field === "avatar_url") setUploadingAvatar(false);
      else setUploadingCv(false);
    }
  };

  if (loading) return <div className="p-10 text-center font-bold">Memuat Profil...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Settings & Profile</h1>
        <p className="text-stone-400 mt-2">Ubah identitas, bio, foto utama, dan kontak Anda.</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri: Foto & Upload */}
        <div className="space-y-6">
          <div className="bg-stone-900 border border-stone-800 p-6 rounded-3xl space-y-4 text-stone-100">
            <h2 className="font-bold text-lg">Foto Profil / Avatar (Bulat)</h2>
            <div className="flex flex-col items-center gap-4 border-b border-stone-800 pb-6 mb-2">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-stone-700 bg-stone-800 flex items-center justify-center">
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-10 h-10 text-stone-400" />
                )}
              </div>
              <label className="w-full cursor-pointer bg-stone-800 hover:bg-stone-700 text-stone-100 px-4 py-3 rounded-xl border border-stone-700 flex justify-center items-center gap-2 transition-colors">
                {uploadingAvatar ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                <span className="text-sm font-semibold">{uploadingAvatar ? "Mengunggah..." : "Upload Avatar"}</span>
                <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => handleFileUpload(e, "avatar_url")} />
              </label>
              <p className="text-xs text-stone-500 text-center">Ditampilkan di sudut layar, kotak Admin & Navbar (rasio kotak/bulat). Minimal 200x200px.</p>
            </div>

            <h2 className="font-bold text-lg pt-2">Foto / Gambar Hero Utama</h2>
            <div className="flex flex-col items-center gap-4">
              {profile.photo_url ? (
                <div className="w-48 h-56 md:w-full md:max-w-[280px] md:aspect-[3/4] rounded-2xl overflow-hidden border-2 border-primary/30 bg-muted/50 relative">
                  <img src={profile.photo_url} alt="Profile" className="w-full h-full object-cover object-top" />
                </div>
              ) : (
                <div className="w-48 h-56 md:w-full md:max-w-[280px] md:aspect-[3/4] rounded-2xl bg-muted flex flex-col gap-2 items-center justify-center border-2 border-dashed border-border p-4">
                  <User className="w-16 h-16 text-stone-400 dark:text-foreground/20" />
                  <span className="text-sm font-semibold text-stone-500 dark:text-foreground/30">Belum ada foto</span>
                </div>
              )}
              <label className="w-full cursor-pointer bg-primary/10 hover:bg-primary/20 text-primary px-4 py-3 rounded-xl border border-primary/20 flex justify-center items-center gap-2 transition-colors">
                {uploadingPhoto ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                <span className="text-sm font-semibold">{uploadingPhoto ? "Mengunggah..." : "Upload Foto PNG"}</span>
                <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => handleFileUpload(e, "photo_url")} />
              </label>
              <p className="text-xs text-stone-500 text-center">Disarankan: PNG dengan background transparan agar terlihat apik di hero section.</p>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-800 p-6 rounded-3xl space-y-4 text-stone-100">
            <h2 className="font-bold text-lg">File CV / Resume (PDF)</h2>
            {profile.cv_url && (
              <a href={profile.cv_url} target="_blank" rel="noreferrer" className="block text-xs text-primary underline truncate">Lihat CV saat ini →</a>
            )}
            <label className="w-full cursor-pointer bg-stone-800 hover:bg-stone-700 text-stone-100 px-4 py-3 rounded-xl border border-stone-700 flex justify-center items-center gap-2 transition-colors">
              {uploadingCv ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span className="text-sm font-semibold">{uploadingCv ? "Mengunggah..." : "Upload File CV (PDF)"}</span>
              <input type="file" accept=".pdf" className="hidden" onChange={(e) => handleFileUpload(e, "cv_url")} />
            </label>
          </div>
        </div>

        {/* Kolom Kanan: Info Teks */}
        <div className="lg:col-span-2 bg-stone-900 border border-stone-800 p-8 rounded-3xl space-y-6 text-stone-100">
          <h2 className="font-bold text-lg">Informasi Profil</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Nama Lengkap</label>
              <input type="text" value={profile.name || ""} onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="e.g. John Doe" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Profesi / Jabatan</label>
              <input type="text" value={profile.profession || ""} onChange={(e) => setProfile({ ...profile, profession: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="e.g. Creative Director & UI Designer" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Tagline (Kalimat Utama di Hero)</label>
              <input type="text" value={profile.tagline || ""} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="e.g. Elevating Brands through Motion & Design." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Bio Singkat (Sub-teks di Hero)</label>
              <textarea rows={3} value={profile.bio || ""} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                placeholder="Ceritakan dirimu dalam 1-2 kalimat..." />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Status Ketersediaan</label>
              <input type="text" value={profile.availability_status || ""} onChange={(e) => setProfile({ ...profile, availability_status: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="e.g. Available for freelance" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Nomor WhatsApp (tanpa +)</label>
              <input type="text" value={profile.whatsapp_number || ""} onChange={(e) => setProfile({ ...profile, whatsapp_number: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="e.g. 6281234567890" />
            </div>

            {/* Social Media Section */}
            <div className="md:col-span-2 pt-4 mt-2 border-t border-stone-800">
              <h3 className="font-bold text-base mb-4">Link Sosial Media</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold mb-2">Instagram URL</label>
                  <input type="url" value={profile.instagram || ""} onChange={(e) => setProfile({ ...profile, instagram: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="https://instagram.com/username" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2">Twitter / X URL</label>
                  <input type="url" value={profile.twitter || ""} onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="https://twitter.com/username" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2">LinkedIn URL</label>
                  <input type="url" value={profile.linkedin || ""} onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="https://linkedin.com/in/username" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2">GitHub URL</label>
                  <input type="url" value={profile.github || ""} onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="https://github.com/username" />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-4 flex justify-end">
            <button type="submit" disabled={saving}
              className={`font-semibold px-8 py-4 rounded-xl flex items-center gap-2 transition-all ${saved ? 'bg-green-500 text-white' : 'bg-foreground text-background hover:-translate-y-1'}`}>
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {saved ? "Tersimpan! ✓" : saving ? "Menyimpan..." : "Simpan Profil"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

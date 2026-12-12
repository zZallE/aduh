"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Check, MapPin, Store, UserRound } from "lucide-react";
import { isLoggedIn } from "@/lib/data";
import SuccessToast from "@/components/SuccessToast";
import MotionGrid from "@/components/MotionGrid";

export default function PartnerApply() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    category: "",
    businessName: "",
    address: "",
    ktp: "",
    experience: "",
    phone: "",
    description: "",
  });

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }
    const application = JSON.parse(localStorage.getItem("desa:partnerApplication") || "null");
    if (application?.status === "menunggu-kurasi" || application?.status === "disetujui") {
      router.replace("/profile");
      return;
    }
    if (application?.status === "perlu-perbaikan" || application?.status === "ditolak") {
      setForm((current) => ({ ...current, ...application }));
    }
    setReady(true);
  }, [router]);

  if (!ready) return null;

  const set = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.category || !form.businessName || !form.address || !form.ktp || !form.experience || !form.phone) {
      setError("Lengkapi kategori, nama, lokasi, KTP, lama beroperasi, dan nomor telepon.");
      return;
    }
    if (!/^\d{16}$/.test(form.ktp)) {
      setError("Nomor KTP harus terdiri dari 16 angka.");
      return;
    }

    const application = {
      ...form,
      status: "menunggu-kurasi",
      submittedAt: new Date().toISOString(),
      reviewNote: "",
    };
    localStorage.setItem("desa:partnerApplication", JSON.stringify(application));
    setError("");
    setToast(true);
    window.setTimeout(() => router.push("/profile"), 1000);
  };

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md pb-10 lg:max-w-5xl lg:px-8 lg:pb-16">
      <SuccessToast visible={toast} message="Pengajuan Mitra berhasil dikirim" />
      <header className="liquid-glass sticky top-3 z-40 mx-3 flex h-14 items-center gap-3 rounded-md px-4 lg:mx-0">
        <Link href="/profile" aria-label="Kembali" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Pengajuan Mitra</p>
          <h1 className="font-serif text-lg text-navy">Daftar sebagai Mitra</h1>
        </div>
      </header>

      <form onSubmit={submit} className="grid gap-3 px-5 pt-5 lg:grid-cols-2 lg:gap-4 lg:px-0">
        <p className="mb-0 rounded-sm border border-[#B87333]/20 bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D] lg:col-span-2">
          Prototipe ini menyimpan data di perangkat dan belum memiliki penyimpanan aman. Jangan masukkan nomor KTP asli.
        </p>
        <section className="glass-card rounded-md p-4">
          <h2 className="mb-3 font-serif text-lg text-navy">Jenis Mitra</h2>
          <MotionGrid className="grid grid-cols-3 gap-2" itemClassName="h-full min-w-0">
            {[
              ["Penginapan", "penginapan"],
              ["Guide", "guide"],
              ["UMKM", "umkm"],
            ].map(([label, value]) => (
              <button
                key={value}
                type="button"
                onClick={() => setForm((current) => ({ ...current, category: value }))}
                aria-pressed={form.category === value}
                className={`relative flex h-full w-full min-h-[78px] flex-col items-center justify-center gap-2 rounded-sm border text-[10px] font-bold ${
                  form.category === value
                    ? "border-navy/10 text-oat"
                    : "border-navy/8 bg-ivory text-navy"
                }`}
              >
                {form.category === value && <motion.span layoutId="partner-category-active" className="absolute inset-0 rounded-sm bg-navy" transition={{ type: "spring", stiffness: 360, damping: 30 }} />}
                {value === "guide" ? <UserRound className="relative z-10" size={18} /> : <Store className="relative z-10" size={18} />}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </MotionGrid>
        </section>

        <section className="glass-card rounded-md p-4">
          <h2 className="mb-3 font-serif text-lg text-navy">Informasi bisnis</h2>
          <div className="space-y-3">
            <input
              value={form.businessName}
              onChange={set("businessName")}
              placeholder={form.category === "guide" ? "Nama Guide" : form.category === "umkm" ? "Nama UMKM" : "Nama Penginapan"}
              className="h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
            />
            <label className="block text-[10px] font-bold text-navy">
              Lokasi usaha / wilayah guide
              <span className="mt-2 flex items-center gap-2 rounded-sm border border-navy/8 bg-ivory px-3">
                <MapPin size={15} className="text-navy/45" />
                <input
                  value={form.address}
                  onChange={set("address")}
                  placeholder={form.category === "guide" ? "Contoh: Area Sembalun" : "Alamat lengkap"}
                  className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none"
                />
              </span>
            </label>
            <input
              value={form.ktp}
              onChange={set("ktp")}
              placeholder="Nomor KTP (16 angka)"
              inputMode="numeric"
              maxLength={16}
              className="h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
            />
            <input
              value={form.experience}
              onChange={set("experience")}
              placeholder="Sudah beroperasi berapa lama?"
              className="h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
            />
            <input
              value={form.phone}
              onChange={set("phone")}
              placeholder="Nomor telepon bisnis"
              inputMode="tel"
              className="h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
            />
            <textarea
              value={form.description}
              onChange={set("description")}
              placeholder="Ceritakan singkat layanan atau produk Anda"
              className="min-h-24 w-full resize-none rounded-sm border border-navy/8 bg-ivory px-3 py-3 text-sm outline-none"
            />
          </div>
        </section>

        {error && (
          <p className="text-reveal rounded-sm bg-[#FFF1F0] px-3 py-2 text-xs font-semibold text-[#C2413A] lg:col-span-2" role="alert">
            {error}
          </p>
        )}

        <label className="mt-1 flex items-start gap-3 text-xs leading-5 text-navy/70 lg:col-span-2">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-xs border border-navy/15 bg-ivory">
            <Check size={12} />
          </span>
          Data akan digunakan untuk proses kurasi dan verifikasi Mitra.
        </label>

        <button type="submit" className="spring-enter h-14 w-full rounded-md bg-navy text-sm font-bold text-oat lg:col-span-2">
          Kirim pengajuan Mitra
        </button>
      </form>
    </main>
  );
}

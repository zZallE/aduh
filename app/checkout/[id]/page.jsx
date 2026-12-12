"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Check, ImagePlus, Plus, Trash2, UserRound, X } from "lucide-react";
import { createLoginUrl, getPlace, isLoggedIn, maskIdentity } from "@/lib/data";
import SuccessToast from "@/components/SuccessToast";
import MotionGrid from "@/components/MotionGrid";

export default function Checkout() {
  const params = useParams();
  const router = useRouter();
  const place = getPlace(params.id);
  const [authorized, setAuthorized] = useState(false);
  const [passengers, setPassengers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [profile, setProfile] = useState({ name: "", address: "", contact: "" });
  const [form, setForm] = useState({
    name: "",
    ktp: "",
    address: "",
    emergencyName: "",
    emergencyPhone: "",
  });
  const [date, setDate] = useState("");
  const [save, setSave] = useState(true);
  const [ktpPhoto, setKtpPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const photoInputRef = useRef(null);
  const [toast, setToast] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace(createLoginUrl(`/checkout/${params.id}`));
      return;
    }
    setPassengers(JSON.parse(localStorage.getItem("desa:passengers") || "[]"));
    setProfile(JSON.parse(localStorage.getItem("desa:profile") || "{}"));
    setAuthorized(true);
  }, [params.id, router]);

  useEffect(() => {
    if (!ktpPhoto) return;
    return () => URL.revokeObjectURL(ktpPhoto);
  }, [ktpPhoto]);

  if (!authorized) return null;

  if (!place) {
    return (
      <main className="soft-mesh mx-auto flex min-h-dvh max-w-md items-center px-5">
        <div className="glass-card w-full rounded-md p-6 text-center">
          <h1 className="font-serif text-xl text-navy">Pemesanan tidak ditemukan</h1>
          <Link href="/" className="mt-4 inline-block text-sm font-bold text-navy">Kembali</Link>
        </div>
      </main>
    );
  }

  const choosePassenger = (passenger) => {
    setSelected(passenger.id);
    setForm({
      name: passenger.name,
      ktp: passenger.ktp,
      address: passenger.address,
      emergencyName: passenger.emergencyName,
      emergencyPhone: passenger.emergencyPhone,
    });
  };

  const removePassenger = (id) => {
    const next = passengers.filter((passenger) => passenger.id !== id);
    setPassengers(next);
    localStorage.setItem("desa:passengers", JSON.stringify(next));
    if (selected === id) setSelected(null);
  };

  const handleKtpPhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setPhotoError("Pilih foto berformat JPG, PNG, atau WEBP.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError("Ukuran foto maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    setKtpPhoto(URL.createObjectURL(file));
    setPhotoError("");
    setError("");
  };

  const removeKtpPhoto = () => {
    setKtpPhoto("");
    setPhotoError("");
    if (photoInputRef.current) photoInputRef.current.value = "";
  };

  const submit = (event) => {
    event.preventDefault();
    if (!date || !form.name || !form.ktp || !form.address || !form.emergencyName || !form.emergencyPhone) {
      setError("Lengkapi tanggal, KTP, alamat, dan kontak darurat.");
      return;
    }
    if (!/^\d{16}$/.test(form.ktp)) {
      setError("Nomor KTP harus terdiri dari 16 angka.");
      return;
    }
    if (!ktpPhoto) {
      setError(photoError || "Tambahkan foto KTP untuk melanjutkan.");
      return;
    }

    if (save) {
      const passenger = {
        id: selected || `p-${Date.now()}`,
        name: form.name,
        ktp: form.ktp,
        address: form.address,
        emergencyName: form.emergencyName,
        emergencyPhone: form.emergencyPhone,
      };
      const next = [
        passenger,
        ...passengers.filter((item) => item.id !== passenger.id),
      ].slice(0, 5);
      setPassengers(next);
      localStorage.setItem("desa:passengers", JSON.stringify(next));
    }

    const booking = {
      id: `order-${Date.now()}`,
      placeId: place.id,
      placeName: place.name,
      date,
      passenger: form,
      ktpPhotoProvided: true,
      status: "menunggu-konfirmasi",
      submittedAt: new Date().toISOString(),
    };
    localStorage.setItem("desa:lastBooking", JSON.stringify(booking));
    setError("");
    setToast(true);
    window.setTimeout(() => router.push(`/orders/${booking.id}`), 1200);
  };

  return (
    <main className="soft-mesh mx-auto min-h-dvh w-full max-w-[1440px] pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <SuccessToast visible={toast} message="Permintaan tersimpan di perangkat" />
      <header className="liquid-glass sticky top-[calc(env(safe-area-inset-top)+0.75rem)] z-40 mx-3 flex h-14 items-center gap-3 rounded-md px-4 lg:mx-auto lg:w-[calc(100%-4rem)] lg:max-w-6xl">
        <Link href={`/place/${place.id}`} aria-label="Kembali" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Pemesanan</p>
          <h1 className="font-serif text-lg text-navy">Checkout</h1>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 pt-4 sm:gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.8fr)] lg:items-start lg:gap-6 lg:px-8 lg:pt-6">
        <aside aria-label="Ringkasan pemesanan" className="grid gap-3 px-5 lg:order-2 lg:sticky lg:top-[calc(env(safe-area-inset-top)+5.5rem)] lg:px-0">
          <section className="glass-card flex gap-3 rounded-md p-3 lg:gap-4 lg:p-4">
            <motion.img layoutId={`place-image-${place.id}`} src={place.img} alt={place.name} className="h-20 w-20 shrink-0 rounded-sm object-cover lg:h-24 lg:w-24" transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }} />
            <div className="min-w-0 py-1">
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">{place.cat}</p>
              <h2 className="mt-1 truncate font-serif text-[16px] text-navy lg:text-lg">{place.name}</h2>
              <p className="mt-1 text-xs font-bold text-navy">{place.price}</p>
            </div>
          </section>
          <p className="rounded-sm border border-[#B87333]/20 bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
            Demo lokal: permintaan belum dikirim ke Mitra. Data tamu dan NIK disimpan di browser; foto KTP hanya pratinjau sementara dan tidak disimpan. Gunakan data contoh, bukan data asli.
          </p>
        </aside>

        <form onSubmit={submit} className="px-5 lg:order-1 lg:px-0">
          {passengers.length > 0 && (
            <section className="mb-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-lg text-navy">Penumpang tersimpan</h2>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex items-center gap-1 text-[10px] font-bold text-navy"
                >
                  <Plus size={13} /> Baru
                </button>
              </div>
              <MotionGrid className="grid gap-2" itemClassName="h-full min-w-0">
                {passengers.map((passenger) => (
                  <div
                    key={passenger.id}
                    className={`glass-card flex h-full items-center gap-3 rounded-md p-3 ${selected === passenger.id ? "ring-2 ring-navy/30" : ""}`}
                  >
                    <button type="button" onClick={() => choosePassenger(passenger)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky/55 text-navy">
                        <UserRound size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-navy">{passenger.name}</p>
                        <p className="mt-0.5 truncate text-[9px] text-ink/45">KTP · {maskIdentity(passenger.ktp)}</p>
                      </div>
                    </button>
                    {selected === passenger.id && <Check size={16} className="text-[#55799A]" />}
                    <button type="button" aria-label={`Hapus ${passenger.name}`} onClick={() => removePassenger(passenger.id)} className="grid h-8 w-8 place-items-center text-ink/40">
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </MotionGrid>
            </section>
          )}

          <MotionGrid className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-4" itemClassName={(_, index) => index === 0 ? "min-w-0 lg:col-span-2" : "min-w-0"}>
            <section className="glass-card rounded-md p-4 lg:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <CalendarDays size={17} className="text-navy" />
                <h2 className="font-serif text-lg text-navy">Rencana kunjungan</h2>
              </div>
              <label className="block text-[10px] font-bold text-navy">
                Tanggal kunjungan
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="mt-2 h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
                />
              </label>
            </section>

            <section className="glass-card rounded-md p-4">
              <h2 className="mb-4 font-serif text-lg text-navy">Data tamu</h2>
              <div className="space-y-3">
                {[
                  ["name", "Nama sesuai KTP", "text"],
                  ["ktp", "Nomor KTP", "text"],
                  ["address", "Alamat rumah", "text"],
                ].map(([key, placeholder, type]) => (
                  <input
                    key={key}
                    type={type}
                    value={form[key]}
                    onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                    placeholder={placeholder}
                    inputMode={key === "ktp" ? "numeric" : undefined}
                    maxLength={key === "ktp" ? 16 : undefined}
                    className="h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
                  />
                ))}
              </div>
              <div className="mt-4">
                <p className="mb-2 text-[10px] font-bold text-navy">
                  Foto KTP <span className="text-[#A9342E]">(wajib)</span>
                </p>
                {ktpPhoto ? (
                  <div className="relative overflow-hidden rounded-sm border border-navy/10 bg-ivory">
                    <img src={ktpPhoto} alt="Pratinjau foto KTP" className="max-h-48 w-full object-contain" />
                    <button
                      type="button"
                      onClick={removeKtpPhoto}
                      aria-label="Hapus foto KTP"
                      className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-navy shadow-sm"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="flex min-h-20 cursor-pointer items-center gap-3 rounded-sm border border-dashed border-navy/20 bg-ivory px-3 py-3 transition-colors hover:border-navy/40">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sky/45 text-navy">
                      <ImagePlus size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-navy">Pilih foto KTP</span>
                      <span className="mt-1 block text-[10px] leading-4 text-ink/50">JPG, PNG, atau WEBP · Maks. 5 MB</span>
                    </span>
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleKtpPhotoChange}
                      className="sr-only"
                      aria-label="Pilih foto KTP"
                    />
                  </label>
                )}
                {photoError && <p className="mt-2 text-[10px] font-semibold text-[#C2413A]" role="alert">{photoError}</p>}
                <p className="mt-2 text-[10px] leading-4 text-ink/50">
                  Foto hanya tampil sebagai pratinjau di halaman ini; belum diunggah atau disimpan.
                </p>
              </div>
            </section>

            <section className="glass-card rounded-md p-4">
              <h2 className="mb-4 font-serif text-lg text-navy">Kontak darurat</h2>
              <div className="space-y-3">
                <input
                  value={form.emergencyName}
                  onChange={(event) => setForm((current) => ({ ...current, emergencyName: event.target.value }))}
                  placeholder="Nama kontak darurat"
                  className="h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
                />
                <input
                  value={form.emergencyPhone}
                  onChange={(event) => setForm((current) => ({ ...current, emergencyPhone: event.target.value }))}
                  placeholder="Nomor kontak darurat"
                  className="h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
                />
              </div>
            </section>
          </MotionGrid>

          {error && (
            <p className="text-reveal mt-3 rounded-sm bg-[#FFF1F0] px-3 py-2 text-xs font-semibold text-[#C2413A]" role="alert">
              {error}
            </p>
          )}

          <label className="mt-4 flex items-center gap-3 text-xs font-semibold text-navy">
            <input
              type="checkbox"
              checked={save}
              onChange={(event) => setSave(event.target.checked)}
              className="h-4 w-4 accent-[#183B52]"
            />
            Simpan sebagai penumpang untuk pemesanan berikutnya
          </label>

          <button type="submit" className="spring-enter mt-5 h-14 w-full rounded-md bg-navy text-sm font-bold text-oat">
            Simpan permintaan demo
          </button>
        </form>
      </div>
    </main>
  );
}

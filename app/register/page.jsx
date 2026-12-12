"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { login, safeInternalPath } from "@/lib/data";

export default function Register() {
  const router = useRouter();
  const [nextPath, setNextPath] = useState("/");
  const [form, setForm] = useState({
    name: "",
    username: "",
    contact: "",
    password: "",
  });
  const [step, setStep] = useState("details");
  const [challengeId, setChallengeId] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const field = "glass-card w-full rounded-md px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-navy/15";
  const set = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));
  const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact.trim());
  const phoneLike = /^\+[1-9]\d{7,14}$/.test(form.contact.trim().replace(/[ -]/g, ""));
  const channel = emailLike ? "email" : "whatsapp";

  useEffect(() => {
    setNextPath(safeInternalPath(new URLSearchParams(window.location.search).get("next")));
  }, []);

  function validateForm() {
    if (!form.name.trim() || !/^[a-zA-Z0-9_]{3,20}$/.test(form.username.trim()) || !form.password || form.password.length < 8) {
      setError("Isi nama, username 3–20 karakter (huruf, angka, atau _), dan kata sandi minimal 8 karakter.");
      return false;
    }
    if (!emailLike && !phoneLike) {
      setError("Masukkan email yang valid atau nomor WhatsApp dengan kode negara.");
      return false;
    }
    setError("");
    return true;
  }

  function registerWithoutOtp(event) {
    event.preventDefault();
    if (busy || !validateForm()) return;

    const contact = emailLike
      ? form.contact.trim().toLowerCase()
      : form.contact.trim().replace(/[ -]/g, "");
    const userProfile = {
      name: form.name.trim(),
      username: form.username.trim(),
      email: emailLike ? contact : "",
      phone: phoneLike ? contact : "",
      contact,
      address: "",
      role: "user",
    };

    login(userProfile.username, "user");
    localStorage.setItem("desa:profile", JSON.stringify(userProfile));
    router.push(nextPath);
  }

  async function requestOtp(event) {
    if (event) event.preventDefault();
    if (busy || !validateForm()) return;

    setBusy(true);
    let response;
    try {
      response = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, contact: emailLike ? form.contact.trim() : form.contact.trim().replace(/[ -]/g, ""), channel }),
      });
    } catch {
      setError("Tidak dapat menghubungi layanan verifikasi. Data pendaftaran tidak disimpan.");
      setBusy(false);
      return;
    }

    let result;
    try {
      result = await response.json();
    } catch {
      setError("Layanan verifikasi mengirim respons yang tidak dapat dibaca. Data pendaftaran tidak disimpan.");
      setBusy(false);
      return;
    }
    setBusy(false);

    if (!response.ok) {
      setError(result.error || "Kode OTP belum dapat dikirim. Data pendaftaran tidak disimpan.");
      return;
    }
    if (!result.challengeId) {
      setError("Layanan verifikasi belum mengembalikan sesi OTP. Data pendaftaran tidak disimpan.");
      return;
    }

    setChallengeId(result.challengeId);
    setStep("otp");
  }

  async function verifyOtp(event) {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError("Masukkan kode OTP 6 angka.");
      return;
    }

    setBusy(true);
    setError("");
    let response;
    try {
      response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId, otp }),
      });
    } catch {
      setError("Tidak dapat menghubungi layanan verifikasi. Akun belum dibuat.");
      setBusy(false);
      return;
    }

    let result;
    try {
      result = await response.json();
    } catch {
      setError("Layanan verifikasi mengirim respons yang tidak dapat dibaca. Akun belum dibuat.");
      setBusy(false);
      return;
    }
    setBusy(false);

    if (!response.ok) {
      setError(result.error || "Kode OTP belum dapat diverifikasi. Akun belum dibuat.");
      return;
    }
    if (!result.user?.username || !result.user?.name) {
      setError("Verifikasi berhasil, tetapi data akun tidak lengkap. Akun belum disimpan di perangkat.");
      return;
    }

    const userProfile = {
      name: result.user.name,
      username: result.user.username,
      email: result.user.email || "",
      phone: result.user.phone || "",
      contact: result.user.email || result.user.phone || "",
      address: result.user.address || "",
      role: "user",
    };
    login(userProfile.username, "user");
    localStorage.setItem("desa:profile", JSON.stringify(userProfile));
    router.push(nextPath);
  }

  return (
    <main className="soft-mesh mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-8 pt-8 lg:pt-12">
      <Link href="/profile" aria-label="Kembali ke profil" className="mb-8 grid h-10 w-10 place-items-center rounded-full text-navy">
        <ArrowLeft size={20} />
      </Link>
      {step === "details" ? (
        <>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Daftar penjelajah</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-navy">Buat akunmu</h1>
          <p className="mt-2 text-sm leading-6 text-ink/70">
            Untuk sementara, kamu bisa melanjutkan tanpa OTP. Verifikasi OTP tetap tersedia sebagai opsi.
          </p>
          <p className="mt-3 rounded-sm bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
            Pendaftaran tanpa OTP menyimpan profil demo di perangkat ini. Pengiriman dan verifikasi OTP belum aktif sampai backend dikonfigurasi.
          </p>
          <form onSubmit={registerWithoutOtp} className="mt-6 space-y-3">
            {error && <p className="text-reveal text-xs font-semibold text-[#C2413A]" role="alert">{error}</p>}
            <input className={field} placeholder="Nama lengkap" autoComplete="name" value={form.name} onChange={set("name")} />
            <input className={field} placeholder="Username" autoComplete="username" maxLength={20} value={form.username} onChange={set("username")} />
            <input className={field} placeholder="Email atau nomor WhatsApp (+628...)" autoComplete="email" value={form.contact} onChange={set("contact")} />
            {form.contact && (emailLike || phoneLike) && (
              <p className="px-1 text-[10px] text-ink/50">
                Kode verifikasi akan dikirim melalui {channel === "email" ? "email" : "WhatsApp"}.
              </p>
            )}
            <input className={field} type="password" placeholder="Kata sandi (min. 8 karakter)" minLength={8} autoComplete="new-password" value={form.password} onChange={set("password")} />
            <button disabled={busy} className="spring-enter w-full rounded-md bg-navy py-4 font-semibold text-oat disabled:opacity-60">
              Daftar tanpa OTP (sementara)
            </button>
            <button type="button" disabled={busy} onClick={() => requestOtp()} className="w-full rounded-md border border-navy/15 py-3.5 text-sm font-semibold text-navy disabled:opacity-60">
              {busy ? "Meminta kode..." : "Gunakan verifikasi OTP (opsional)"}
            </button>
          </form>
          <p className="mt-auto pt-8 text-center text-sm text-ink/70">
            Sudah punya akun? <Link href={`/login?next=${encodeURIComponent(nextPath)}`} className="font-bold text-navy underline decoration-gold decoration-2 underline-offset-4">Masuk</Link>
          </p>
        </>
      ) : (
        <>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Verifikasi akun</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-navy">Masukkan kode OTP</h1>
          <p className="mt-2 text-sm leading-6 text-ink/70">
            Kode 6 angka dikirim ke {form.contact} melalui {channel === "email" ? "email" : "WhatsApp"}.
          </p>
          <form onSubmit={verifyOtp} className="mt-6 space-y-3">
            {error && <p className="text-reveal text-xs font-semibold text-[#C2413A]" role="alert">{error}</p>}
            <input
              className={`${field} text-center text-xl tracking-[0.35em]`}
              aria-label="Kode OTP"
              placeholder="000000"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
            />
            <button disabled={busy} className="w-full rounded-md bg-navy py-4 font-semibold text-oat disabled:opacity-60">
              {busy ? "Memverifikasi..." : "Verifikasi dan buat akun"}
            </button>
          </form>
          <button type="button" disabled={busy} onClick={requestOtp} className="mt-4 text-sm font-bold text-navy disabled:opacity-50">
            Kirim ulang kode
          </button>
          <button type="button" disabled={busy} onClick={() => { setStep("details"); setError(""); setOtp(""); }} className="mt-3 text-xs text-ink/60 disabled:opacity-50">
            Ganti data pendaftaran
          </button>
        </>
      )}
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Compass } from "lucide-react";
import { login, safeInternalPath } from "@/lib/data";

export default function Login() {
  const router = useRouter();
  const [nextPath, setNextPath] = useState("/");
  const [show, setShow] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const field = "glass-card w-full rounded-md px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-navy/15";

  useEffect(() => {
    setNextPath(safeInternalPath(new URLSearchParams(window.location.search).get("next")));
  }, []);

  function submit(event) {
    event.preventDefault();
    if (!identifier || password.length < 8) {
      setError("Gunakan email/nomor HP yang valid dan kata sandi minimal 8 karakter.");
      return;
    }
    const emailLike = identifier.includes("@");
    const phoneLike = /^[+0-9][0-9]{9,14}$/.test(identifier.replace(/[ -]/g, ""));
    if (!emailLike && !phoneLike) {
      setError("Masukkan email atau nomor HP yang valid.");
      return;
    }
    setError("");
    login(identifier.split("@")[0], "user");
    router.push(nextPath);
  }

  return (
    <main className="soft-mesh mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-8 pt-16">
      <div className="flex items-center justify-between">
        <Compass size={32} strokeWidth={1.5} className="text-navy" />
        <span className="font-serif text-sm italic text-ink/45">Desa Jelajah</span>
      </div>
      <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Akses perjalanan</p>
      <h1 className="mt-3 font-serif text-[44px] leading-[0.95] tracking-[-0.045em] text-navy">Masuk ke<br />cerita desa.</h1>
      <p className="mt-2 text-sm text-ink/70">Masuk untuk melanjutkan perjalananmu.</p>
      <p className="mt-3 rounded-sm bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
        Mode demo lokal: autentikasi dan verifikasi akun server belum aktif.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        {error && (
          <p className="text-reveal text-xs font-semibold text-[#C2413A]" role="alert">
            {error}
          </p>
        )}
        <input
          className={`${field} ${error ? "state-error" : ""}`}
          placeholder="Email atau nomor HP"
          autoComplete="username"
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value);
            if (error) setError("");
          }}
        />
        <div className="relative">
          <input className={`${field} pr-12`} type={show ? "text" : "password"} placeholder="Kata sandi" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Sembunyikan sandi" : "Tampilkan sandi"} className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-ink/60">
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <button className="spring-enter w-full rounded-md bg-navy py-4 font-semibold text-oat shadow-soft active:scale-[0.99]">Masuk</button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-ink/50">
        <span className="h-px flex-1 bg-powder" />atau<span className="h-px flex-1 bg-powder" />
      </div>
      <button type="button" disabled className="glass-card flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-md py-3.5 text-sm font-semibold text-navy/45">
        <span className="grid h-5 w-5 place-items-center rounded-full border border-navy/30 text-[11px] font-bold">G</span>
        Login Google belum tersedia
      </button>

      <p className="mt-auto pt-10 text-center text-sm text-ink/70">
        Belum punya akun? <Link href={`/register?next=${encodeURIComponent(nextPath)}`} className="font-bold text-navy underline decoration-gold decoration-2 underline-offset-4">Daftar sekarang</Link>
      </p>
    </main>
  );
}

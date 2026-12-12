"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ClipboardCheck, ShieldCheck, UsersRound } from "lucide-react";
import { getRole, isLoggedIn } from "@/lib/data";
import MotionGrid from "@/components/MotionGrid";

export default function AdminPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState("Belum ada pengajuan");

  useEffect(() => {
    if (!isLoggedIn() || getRole() !== "admin") {
      router.replace("/");
      return;
    }
    const application = JSON.parse(localStorage.getItem("desa:partnerApplication") || "null");
    if (application) {
      setApplicationStatus(application.status.replaceAll("-", " "));
    }
    setReady(true);
  }, [router]);

  if (!ready) return null;

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-10 pt-5 lg:max-w-5xl lg:px-8 lg:pb-16 lg:pt-10">
      <header className="liquid-glass flex h-14 items-center gap-3 rounded-md px-4">
        <Link href="/" aria-label="Kembali" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Panel Admin</p>
          <h1 className="font-serif text-lg text-navy">Pengelolaan Desa Jelajah</h1>
        </div>
      </header>

      <section className="mt-5">
        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#55799A]">Ringkasan prototipe</p>
        <h2 className="mt-1 font-serif text-2xl text-navy">Kontrol operasional</h2>
        <p className="mt-2 text-xs leading-5 text-ink/55">
          Admin mengatur akses dan tata kelola; Operator menangani kurasi harian.
        </p>
      </section>

      <MotionGrid className="mt-4 grid grid-cols-2 gap-3 lg:gap-4" itemClassName="h-full min-w-0">
        <div className="glass-card h-full rounded-md p-4">
          <ClipboardCheck size={17} className="text-navy" />
          <p className="mt-3 text-[9px] text-ink/45">Status pengajuan lokal</p>
          <p className="mt-1 text-sm font-bold capitalize text-navy">{applicationStatus}</p>
        </div>
        <div className="glass-card h-full rounded-md p-4">
          <UsersRound size={17} className="text-navy" />
          <p className="mt-3 text-[9px] text-ink/45">Manajemen akun</p>
          <p className="mt-1 text-sm font-bold text-navy">Perlu backend</p>
        </div>
      </MotionGrid>

      <Link href="/operator" className="mt-4 flex min-h-14 items-center gap-3 rounded-md bg-navy px-4 text-sm font-bold text-oat">
        <ClipboardCheck size={18} /> Buka antrean kurasi Operator
      </Link>

      <div className="glass-card mt-4 flex items-start gap-3 rounded-md p-4">
        <ShieldCheck size={17} className="mt-0.5 shrink-0 text-navy" />
        <p className="text-[10px] leading-5 text-ink/60">
          Penetapan role, audit tindakan, verifikasi identitas, dan data lintas pengguna belum tersedia. Penyimpanan browser tidak dapat dipakai untuk kontrol akses produksi.
        </p>
      </div>
    </main>
  );
}

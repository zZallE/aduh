"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, UsersRound } from "lucide-react";
import MotionGrid from "@/components/MotionGrid";

const PACKAGES = [
  {
    id: "sembalun",
    village: "Desa Sembalun",
    area: "Lombok Timur",
    title: "Alam & Kehidupan Desa",
    summary: "Homestay lokal, jelajah alam, sarapan desa, dan pemandu warga.",
    pricePerPersonDay: 325000,
  },
  {
    id: "pentingsari",
    village: "Desa Pentingsari",
    area: "Sleman, Yogyakarta",
    title: "Belajar dari Desa",
    summary: "Aktivitas budaya, tur kampung, kuliner lokal, dan homestay.",
    pricePerPersonDay: 285000,
  },
  {
    id: "penglipuran",
    village: "Desa Penglipuran",
    area: "Bangli, Bali",
    title: "Budaya & Kerajinan",
    summary: "Tur budaya, workshop kerajinan, kuliner, dan pendamping lokal.",
    pricePerPersonDay: 390000,
  },
];

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

function positiveInteger(value, fallback) {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function PackageResults() {
  const searchParams = useSearchParams();
  const people = positiveInteger(searchParams.get("people"), 25);
  const days = positiveInteger(searchParams.get("days"), 2);
  const budget = positiveInteger(searchParams.get("budget"), 20000000);
  const results = PACKAGES.map((item) => ({
    ...item,
    total: item.pricePerPersonDay * people * days,
  })).filter((item) => item.total <= budget);

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-[1440px] px-5 pb-32 pt-6 lg:px-8 lg:pb-20 lg:pt-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="inline-flex min-h-10 items-center gap-2 text-xs font-bold text-navy/65 hover:text-navy">
          <ArrowLeft size={16} aria-hidden="true" />
          Ubah kriteria
        </Link>

        <section className="mt-4 max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#55799A]">Rekomendasi Samasta AI</p>
          <h1 className="mt-2 font-serif text-3xl leading-tight text-navy sm:text-4xl">Paket untuk rombonganmu</h1>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-ink/55">
            <span className="inline-flex items-center gap-1.5"><UsersRound size={14} aria-hidden="true" />{people} orang</span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} aria-hidden="true" />{days} hari</span>
            <span className="tabular-nums">Maks. {formatRupiah(budget)}</span>
          </div>
        </section>

        {results.length ? (
          <MotionGrid className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3" itemClassName="h-full min-w-0">
            {results.map((item) => (
              <article key={item.id} className="glass-card flex h-full flex-col rounded-lg p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#55799A]">{item.title}</p>
                    <h2 className="mt-2 font-serif text-2xl text-navy">{item.village}</h2>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink/50">
                      <MapPin size={13} aria-hidden="true" />{item.area}
                    </p>
                  </div>
                  <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">Sesuai budget</span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-ink/60">{item.summary}</p>
                <div className="mt-5 border-t border-navy/10 pt-4">
                  <p className="text-[10px] text-ink/45">Estimasi untuk {people} orang · {days} hari</p>
                  <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-navy">{formatRupiah(item.total)}</p>
                  <p className="mt-1 text-[10px] text-ink/45">Estimasi demo, konfirmasi harga dengan pengurus desa.</p>
                </div>
              </article>
            ))}
          </MotionGrid>
        ) : (
          <section className="glass-card mt-6 rounded-lg p-5 sm:p-7">
            <h2 className="font-serif text-2xl text-navy">Belum ada paket dalam budget ini</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-ink/60">
              Naikkan maksimal budget atau ubah jumlah orang dan durasi agar kami bisa menampilkan pilihan paket.
            </p>
            <Link href="/" className="ios-control mt-4 inline-flex items-center justify-center rounded-sm bg-navy px-4 text-sm font-bold text-white">
              Ubah kriteria
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}

export default function PackageResultsPage() {
  return (
    <Suspense fallback={<main className="mx-auto min-h-[50vh] max-w-7xl px-5 py-10 text-sm text-ink/55">Memuat rekomendasi paket...</main>}>
      <PackageResults />
    </Suspense>
  );
}

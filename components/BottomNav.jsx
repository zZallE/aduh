"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell, Compass, Bookmark, Sparkles, Megaphone, User } from "lucide-react";
import { motion } from "framer-motion";
import { getRole } from "@/lib/data";

const HIDE = ["/onboarding", "/login", "/register", "/chat", "/checkout", "/partner/apply", "/profile/edit"];
const LEFT = [
  { href: "/", label: "Beranda", Icon: Compass },
  { href: "/saved", label: "Simpan", Icon: Bookmark },
];
const RIGHT = [
  { href: "/notifications", label: "Notifikasi", Icon: Bell },
  { href: "/profile", label: "Profil", Icon: User },
];
const USER_DESKTOP_ITEMS = [
  ...LEFT,
  { href: "/chat", label: "Panduan", Icon: Sparkles },
  ...RIGHT,
];

function Item({ href, label, Icon, path }) {
  const on = href === "/" ? path === "/" : path.startsWith(href);
  return (
    <Link href={href} aria-current={on ? "page" : undefined}
      className={`relative mx-0.5 flex h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-md text-[10px] transition-colors ${on ? "font-bold text-navy" : "font-medium text-ink/55"}`}>
      {on && <motion.span layoutId="mobile-nav-active" className="absolute inset-0 rounded-md bg-navy/[0.06]" transition={{ type: "spring", stiffness: 440, damping: 34 }} />}
      <Icon className="relative z-10" size={19} strokeWidth={on ? 2.2 : 1.65} />
      <span className="relative z-10">{label}</span>
    </Link>
  );
}

export default function BottomNav() {
  const path = usePathname();
  const [role, setRole] = useState("user");
  const [partnerActive, setPartnerActive] = useState("/partner?tab=overview");

  useEffect(() => {
    const application = JSON.parse(localStorage.getItem("desa:partnerApplication") || "null");
    setRole(getRole() === "mitra" && application?.status === "disetujui" ? "mitra" : "user");
    const activeTab = new URLSearchParams(window.location.search).get("tab") || "overview";
    setPartnerActive(`/partner?tab=${activeTab}`);
  }, [path]);
  const isPartner = role === "mitra" && path.startsWith("/partner");
  if (HIDE.some((item) => path.startsWith(item)) && !isPartner) return null;

  const partnerItems = [
    { href: "/partner?tab=overview", label: "Ringkasan", Icon: Compass },
    { href: "/partner?tab=homestay", label: "Kelola", Icon: Megaphone },
    { href: "/partner?tab=pesanan", label: "Pesanan", Icon: Bookmark },
    { href: "/partner?tab=profil", label: "Bisnis", Icon: User },
  ];
  const desktopItems = isPartner ? partnerItems : USER_DESKTOP_ITEMS;

  return (
    <>
      {isPartner ? (
        <nav aria-label="Navigasi Mitra" className="bottom-nav-glass fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[calc(28rem-1.5rem)] rounded-lg pb-[env(safe-area-inset-bottom)] lg:hidden">
          <div className="flex h-[64px] items-center px-2">
            {partnerItems.map((item, index) => (
              <Link key={`${item.label}-${index}`} href={item.href} onClick={() => setPartnerActive(item.href)} aria-current={partnerActive === item.href ? "page" : undefined} className="relative mx-0.5 flex h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-md text-[10px] font-bold text-navy">
                {partnerActive === item.href && <motion.span layoutId="mobile-nav-active" className="absolute inset-0 rounded-md bg-navy/[0.06]" transition={{ type: "spring", stiffness: 440, damping: 34 }} />}
                {index === 1 ? (
                  <span className="relative z-10 grid h-9 w-9 place-items-center rounded-sm bg-navy text-gold"><item.Icon size={18} /></span>
                ) : (
                  <item.Icon className="relative z-10" size={19} />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      ) : (
        <nav aria-label="Navigasi utama" className="bottom-nav-glass fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[calc(28rem-1.5rem)] rounded-lg pb-[env(safe-area-inset-bottom)] lg:hidden">
          <div className="flex h-[64px] items-center px-2">
            {LEFT.map((item) => <Item key={item.href} {...item} path={path} />)}
            <Link href="/chat" aria-label="Cari wisata" aria-current={path.startsWith("/chat") ? "page" : undefined} className={`relative mx-0.5 flex h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-md text-[10px] font-bold ${path.startsWith("/chat") ? "text-navy" : "text-ink/55"}`}>
              {path.startsWith("/chat") && <motion.span layoutId="mobile-nav-active" className="absolute inset-0 rounded-md bg-navy/[0.06]" transition={{ type: "spring", stiffness: 440, damping: 34 }} />}
              <span className={`relative z-10 grid h-9 w-9 place-items-center rounded-sm ${path.startsWith("/chat") ? "bg-navy text-white" : "bg-navy/[0.06] text-navy"}`}>
                <Sparkles size={19} className={path.startsWith("/chat") ? "text-gold" : "text-navy"} />
              </span>
              <span className="relative z-10">Panduan</span>
            </Link>
            {RIGHT.map((item) => <Item key={item.href} {...item} path={path} />)}
          </div>
        </nav>
      )}

      <nav aria-label={isPartner ? "Navigasi Mitra" : "Navigasi utama"} className="mx-auto hidden w-full max-w-[1440px] px-8 pt-[calc(env(safe-area-inset-top)+1rem)] lg:block">
        <div className="liquid-glass flex h-[68px] items-center justify-between rounded-lg px-6">
          <Link href={isPartner ? "/partner" : "/"} className="flex items-center gap-3 text-navy">
            <span className="grid h-10 w-10 place-items-center rounded-sm bg-navy text-gold">
              <Compass size={20} />
            </span>
            <span>
              <span className="block font-serif text-lg font-semibold leading-tight">Desa Jelajah</span>
              <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.14em] text-ink/45">
                {isPartner ? "Portal Mitra" : "Wisata lokal, lebih dekat"}
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-1">
            {desktopItems.map(({ href, label, Icon }) => {
              const active = isPartner
                ? partnerActive === href
                : href === "/"
                  ? path === "/"
                  : path.startsWith(href);
              return (
                <Link
                  key={label}
                  href={href}
                  onClick={() => isPartner && setPartnerActive(href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-11 items-center gap-2 rounded-sm px-4 text-xs transition-colors ${
                    active ? "font-bold text-navy" : "font-semibold text-ink/55 hover:bg-white/50 hover:text-navy"
                  }`}
                >
                  {active && <motion.span layoutId="desktop-nav-active" className="absolute inset-0 rounded-sm bg-navy/[0.07]" transition={{ type: "spring", stiffness: 440, damping: 34 }} />}
                  <Icon className="relative z-10" size={16} />
                  <span className="relative z-10">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}

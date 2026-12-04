"use client";

import { Menu } from "@base-ui/react/menu";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckIcon, LockIcon } from "@/components/icons";
import { accountMenu as m, myInvitations, num, profilePage, type L } from "@/lib/content";
import { useHome } from "@/lib/home-state";

/* ---------- Icons used in the account menu and pages ---------- */
const paths = {
  studio: "M4 5h16v11H4zM9 20h6M12 16v4M10 8.5v4l3.5-2z",
  activities: "M8 4h8v4a4 4 0 0 1-8 0V4Zm-3 1h3v2a3 3 0 0 1-3-2Zm14 0h-3v2a3 3 0 0 0 3-2ZM12 12v5m-4 3h8",
  submissions: "M6 3h9l4 4v14H6zM14 3v5h5M9 13l2 2 4-4",
  invitations: "M3 7l9 6 9-6M3 7v11h18V7M3 7l9-4 9 4",
  profile: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  signOut: "M10 5H5v14h5M15 8l4 4-4 4M19 12H9",
};
export type AccountIcon = keyof typeof paths;
export function AIcon({ name, className = "size-5" }: { name: AccountIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Name and photo from the saved profile, falling back to the sign-in details. */
export function useProfileBasics() {
  const { user, lang } = useHome();
  const [basics, setBasics] = useState<{ name: string; photo: string }>({ name: "", photo: "" });
  useEffect(() => {
    const read = () => {
      try {
        const pr = JSON.parse(localStorage.getItem("bj-profile") ?? "null");
        setBasics({ name: pr?.name ?? "", photo: pr?.photo ?? "" });
      } catch {
        setBasics({ name: "", photo: "" });
      }
    };
    read();
    window.addEventListener("storage", read);
    window.addEventListener("bj-profile", read);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("bj-profile", read);
    };
  }, [user]);
  const fallback = user?.name && !["Google", "Facebook"].includes(user.name) ? user.name : lang === "bn" ? "আরিয়ান রহমান" : "Ariyan Rahman";
  return { name: basics.name || fallback, photo: basics.photo, phone: user?.phone ?? "" };
}

export function MiniAvatar({ name, photo, size = "size-10" }: { name: string; photo: string; size?: string }) {
  return photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photo} alt="" className={`${size} shrink-0 rounded-full object-cover`} />
  ) : (
    <span className={`${size} grid shrink-0 place-items-center rounded-full bg-indigo font-display font-bold text-white`}>{name.slice(0, 1)}</span>
  );
}

const pending = myInvitations.filter((i) => i.state === "pending").length;

/** The avatar dropdown after sign-in: who you are, Studio as the one highlighted entry, then your pages. */
export function AccountMenu() {
  const { tr, lang, signOut } = useHome();
  const router = useRouter();
  const { name, photo, phone } = useProfileBasics();
  const item =
    "flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium text-ink outline-none data-[highlighted]:bg-indigo-wash data-[highlighted]:text-indigo-ink";
  const links: { href: string; label: L; icon: AccountIcon; badge?: number }[] = [
    { href: "/me/activities", label: m.activities, icon: "activities" },
    { href: "/me/submissions", label: m.submissions, icon: "submissions" },
    { href: "/me/invitations", label: m.invitations, icon: "invitations", badge: pending },
    { href: "/me", label: m.profile, icon: "profile" },
  ];
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={tr(m.open)}
        className="relative grid size-11 place-items-center rounded-full ring-indigo outline-none hover:ring-2 focus-visible:ring-2 data-[popup-open]:ring-2"
      >
        <MiniAvatar name={name} photo={photo} size="size-10" />
        {pending > 0 && <span className="absolute top-0 right-0 size-3 rounded-full bg-honey ring-2 ring-white" aria-hidden />}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="end" className="z-50">
          <Menu.Popup className="w-[min(18rem,calc(100vw-1.5rem))] origin-[var(--transform-origin)] rounded-2xl border border-line bg-white p-2 shadow-[0_24px_48px_-20px_rgba(36,34,110,0.4)] transition-[transform,opacity] data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
            <div className="flex items-center gap-3 px-2 py-2">
              <MiniAvatar name={name} photo={photo} size="size-11" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{name}</p>
                <p className="text-sm text-ink-soft tabular-nums">{phone}</p>
              </div>
            </div>
            <Menu.Separator className="my-1.5 h-px bg-line" />
            <Menu.LinkItem
              render={<Link href="/studio" />}
              closeOnClick
              className="my-1 flex items-center gap-3 rounded-xl border-2 border-indigo/60 px-3 py-2.5 text-indigo-ink outline-none data-[highlighted]:border-indigo data-[highlighted]:bg-indigo-wash"
            >
              <AIcon name="studio" className="size-6 shrink-0" />
              <span>
                <span className="block font-semibold">{tr(m.studio)}</span>
                <span className="block text-xs text-ink-soft">{tr(m.studioSub)}</span>
              </span>
            </Menu.LinkItem>
            <Menu.Separator className="my-1.5 h-px bg-line" />
            {links.map((l) => (
              <Menu.LinkItem key={l.href} render={<Link href={l.href} />} closeOnClick className={item}>
                <AIcon name={l.icon} className="size-5 shrink-0 text-ink-soft" />
                <span className="flex-1">{tr(l.label)}</span>
                {!!l.badge && (
                  <span className="grid min-w-6 place-items-center rounded-full bg-honey px-1.5 text-xs font-bold text-ink">{lang === "bn" ? "০১২৩৪৫৬৭৮৯"[l.badge] ?? l.badge : l.badge}</span>
                )}
              </Menu.LinkItem>
            ))}
            <Menu.Separator className="my-1.5 h-px bg-line" />
            <Menu.Item
              onClick={() => {
                signOut();
                router.push("/");
              }}
              className={item}
            >
              <AIcon name="signOut" className="size-5 shrink-0 text-ink-soft" />
              {tr(m.signOut)}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/**
 * Links between the signed-in pages, so each one is a tap away from the others.
 * All five fit on the screen: icons over short names on phones, one row with full names on wider screens.
 */
export function AccountNav() {
  const { tr, lang } = useHome();
  const pathname = usePathname();
  const items: { href: string; label: L; short: L; icon: AccountIcon; badge?: number }[] = [
    { href: "/me", label: m.profile, short: m.profile, icon: "profile" },
    { href: "/me/activities", label: m.activities, short: m.short.activities, icon: "activities" },
    { href: "/me/submissions", label: m.submissions, short: m.short.submissions, icon: "submissions" },
    { href: "/me/invitations", label: m.invitations, short: m.invitations, icon: "invitations", badge: pending },
    { href: "/studio", label: m.studio, short: m.short.studio, icon: "studio" },
  ];
  return (
    <nav aria-label={tr(m.open)} className="grid grid-cols-5 gap-1 rounded-3xl bg-white p-1.5 ring-1 ring-line lg:flex">
      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          aria-label={tr(it.label)}
          aria-current={pathname === it.href ? "page" : undefined}
          className="group flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 text-center font-semibold text-ink-soft hover:text-ink aria-[current=page]:bg-indigo aria-[current=page]:text-white lg:min-h-12 lg:flex-1 lg:flex-row lg:gap-2"
        >
          <span className="relative">
            <AIcon name={it.icon} className="size-6 lg:size-5" />
            {!!it.badge && (
              <span className="absolute -top-1.5 -right-2.5 grid size-4 place-items-center rounded-full bg-honey text-[10px] font-bold text-ink">{num(it.badge, lang)}</span>
            )}
          </span>
          <span className="max-w-full truncate text-xs leading-snug lg:hidden">{tr(it.short)}</span>
          <span className="hidden lg:inline">{tr(it.label)}</span>
        </Link>
      ))}
    </nav>
  );
}

/** Shared top of every signed-in page; shows a sign-in prompt when signed out. */
export function AccountPage({ title, sub, action, children }: { title: L; sub: L; action?: React.ReactNode; children: React.ReactNode }) {
  const { tr, user, lang } = useHome();
  const pathname = usePathname();
  if (!user)
    return (
      <main className="mx-auto max-w-md px-4 py-20 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-indigo-wash text-indigo-ink">
          <LockIcon className="size-7" />
        </span>
        <h1 className="display mt-5 text-3xl font-bold">{tr(profilePage.signInTitle)}</h1>
        <p className="mt-2 text-ink-soft">{tr(profilePage.signInBody)}</p>
        <Link href={`/login?next=${encodeURIComponent(pathname)}`} className="mt-6 inline-flex min-h-13 items-center rounded-full bg-indigo px-8 text-lg font-semibold text-white hover:bg-indigo-ink">
          {lang === "bn" ? "লগ ইন" : "Log in"}
        </Link>
      </main>
    );
  return (
    <main className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
      <AccountNav />
      <header className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-4xl font-bold sm:text-5xl">{tr(title)}</h1>
          <p className="mt-2 max-w-2xl text-lg text-ink-soft">{tr(sub)}</p>
        </div>
        {action}
      </header>
      <div className="mt-8">{children}</div>
    </main>
  );
}

/** A short confirmation at the bottom of the screen, with an optional Undo. */
export function useToast() {
  const [t, setT] = useState<{ msg: string; undo?: () => void; undoLabel?: string } | null>(null);
  useEffect(() => {
    if (!t) return;
    const id = setTimeout(() => setT(null), t.undo ? 5000 : 2500);
    return () => clearTimeout(id);
  }, [t]);
  const view = (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 lg:bottom-8">
      {t && (
        <p className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-5 font-semibold text-white shadow-lg">
          <CheckIcon className="size-4 text-honey" />
          {t.msg}
          {t.undo ? (
            <button
              type="button"
              onClick={() => {
                t.undo?.();
                setT(null);
              }}
              className="min-h-10 rounded-full bg-white/15 px-4 hover:bg-white/25"
            >
              {t.undoLabel}
            </button>
          ) : (
            <span className="w-2" />
          )}
        </p>
      )}
    </div>
  );
  return { show: (msg: string, undo?: () => void, undoLabel?: string) => setT({ msg, undo, undoLabel }), view };
}

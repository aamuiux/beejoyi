"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ages, type AgeKey, type CatKey, type L, type Lang } from "./content";

type HomeState = {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (s: L) => string;
  age: AgeKey | null;
  setAge: (a: AgeKey | null) => void;
  cat: CatKey;
  setCat: (c: CatKey) => void;
  /** Homepage contest tabs; the hero's "Running now" chip switches it */
  tab: HomeTab;
  setTab: (t: HomeTab) => void;
  query: string;
  setQuery: (q: string) => void;
  /** Prototype sign-in: no backend, kept in localStorage so every page agrees. */
  user: User | null;
  /** false until the saved session has been read, so pages don't treat a member as a visitor */
  ready: boolean;
  signIn: (u: User) => void;
  signOut: () => void;
};

export type HomeTab = "all" | "open" | "upcoming";

export type User = { phone: string; role: "parent" | "student"; name?: string };

const Ctx = createContext<HomeState | null>(null);

export function HomeProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");
  const [age, setAgeState] = useState<AgeKey | null>(null);
  const [cat, setCat] = useState<CatKey>("all");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<HomeTab>("all");
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  // Remember language and age choice between visits.
  useEffect(() => {
    const l = localStorage.getItem("bj-lang");
    const a = localStorage.getItem("bj-age");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring persisted prefs after hydration
    if (l === "en" || l === "bn") setLangState(l);
    // Only restore ages that still exist (e.g. "uni" was removed).
    if (a && ages.some((x) => x.key === a)) setAgeState(a as AgeKey);
    try {
      const u = JSON.parse(localStorage.getItem("bj-user") ?? "null");
      if (u?.phone) setUser(u);
    } catch {
      /* ignore a broken saved session */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("bj-lang", l);
  };
  const setAge = (a: AgeKey | null) => {
    setAgeState(a);
    if (a) localStorage.setItem("bj-age", a);
    else localStorage.removeItem("bj-age");
  };

  const signIn = (u: User) => {
    setUser(u);
    localStorage.setItem("bj-user", JSON.stringify(u));
  };
  const signOut = () => {
    setUser(null);
    localStorage.removeItem("bj-user");
  };

  return (
    <Ctx.Provider
      value={{ lang, setLang, tr: (s) => s[lang], age, setAge, cat, setCat, tab, setTab, query, setQuery, user, ready, signIn, signOut }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useHome() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useHome must be used inside HomeProvider");
  return v;
}

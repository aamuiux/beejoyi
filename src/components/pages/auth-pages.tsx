"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CheckIcon } from "@/components/icons";
import { CertificateArt, JoinArt } from "@/components/home/step-art";
import { ages, auth, num, t, type AgeKey } from "@/lib/content";
import { useHome, type User } from "@/lib/home-state";
import { Field } from "./form-bits";
import { OrLine, PhoneOtp, SocialButtons } from "./phone-otp";

/** Only same-site paths are allowed as a return address. */
const safeNext = (v: string | null) => (v && v.startsWith("/") && !v.startsWith("//") ? v : "/");

/** Two columns on desktop: the form, and a picture of what's waiting. Phones get the form only. */
function AuthShell({ children, aside }: { children: React.ReactNode; aside: React.ReactNode }) {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1fr_1fr] lg:items-center">
      <div className="mx-auto w-full max-w-md">{children}</div>
      <div className="hidden lg:block">{aside}</div>
    </main>
  );
}

export function LoginPage() {
  const { tr, signIn } = useHome();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const done = (u: User) => {
    signIn(u);
    router.push(next);
  };

  return (
    <AuthShell
      aside={
        <div className="rounded-[2rem] bg-indigo-wash p-10">
          <div className="relative aspect-[4/3]">
            <div className="absolute inset-0">
              <CertificateArt name={tr(t.how.art.name)} title={tr(t.how.art.certificate)} />
            </div>
          </div>
          <p className="display mt-6 text-3xl font-bold">{tr(auth.login.asideTitle)}</p>
        </div>
      }
    >
      <h1 className="display text-4xl font-bold sm:text-5xl">{tr(auth.login.title)}</h1>
      <p className="mt-2 text-lg text-ink-soft">{tr(auth.login.sub)}</p>
      <div className="mt-8">
        <PhoneOtp idPrefix="login" submitLabel={tr(auth.login.submit)} onVerified={(phone) => done({ phone, role: "parent" })} />
      </div>
      <div className="mt-6 space-y-6">
        <OrLine />
        <SocialButtons onSignIn={(pr) => done({ phone: "01700000000", role: "student", name: pr === "google" ? "Google" : "Facebook" })} />
      </div>
      <p className="mt-8 text-center">
        {tr(auth.login.noAccount)}{" "}
        <Link href={next === "/" ? "/signup" : `/signup?next=${encodeURIComponent(next)}`} className="font-semibold text-indigo-ink underline underline-offset-4">
          {tr(t.nav.join)}
        </Link>
      </p>
    </AuthShell>
  );
}

type Role = "parent" | "student" | "org";
const ROLES: Role[] = ["parent", "student", "org"];

export function SignupPage() {
  const { tr, lang, signIn } = useHome();
  const sp = useSearchParams();
  const next = safeNext(sp.get("next"));
  const as = sp.get("as") as Role;
  const s = auth.signup;

  const [role, setRole] = useState<Role>(ROLES.includes(as) ? as : "parent");
  const [step, setStep] = useState<"who" | "details" | "child" | "done">(ROLES.includes(as) ? "details" : "who");
  const [name, setName] = useState("");
  const [nameTried, setNameTried] = useState(false);
  const [child, setChild] = useState({ name: "", age: "pre" as AgeKey });
  const [childTried, setChildTried] = useState(false);

  // Parents add a child, so they have one more step
  const total = role === "parent" ? 3 : 2;
  const index = step === "who" ? 1 : step === "details" ? 2 : 3;
  const nameLabel = role === "org" ? s.orgName : role === "parent" ? s.parentName : s.name;

  return (
    <AuthShell
      aside={
        <div className="rounded-[2rem] bg-[#E3F2E9] p-10">
          <div className="relative aspect-[4/3]">
            <div className="absolute inset-0">
              <JoinArt cta={tr(t.how.art.join)} />
            </div>
          </div>
          <p className="display mt-6 text-2xl font-bold">{tr(s.perksTitle)}</p>
          <ul className="mt-4 space-y-3">
            {s.perks.map((pk, i) => (
              <li key={i} className="flex gap-3 text-lg">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-leaf-ink text-white">
                  <CheckIcon className="size-3.5" />
                </span>
                {tr(pk)}
              </li>
            ))}
          </ul>
        </div>
      }
    >
      {step !== "done" && (
        <p className="text-sm font-semibold text-ink-soft">
          {tr(s.step)} {num(index, lang)} / {num(total, lang)}
        </p>
      )}

      {step === "who" && (
        <>
          <h1 className="display mt-1 text-4xl font-bold sm:text-5xl">{tr(s.title)}</h1>
          <p className="mt-2 text-lg text-ink-soft">{tr(s.sub)}</p>
          <h2 className="mt-8 font-display text-xl font-semibold">{tr(s.whoTitle)}</h2>
          <RadioGroup value={role} onValueChange={(v) => setRole(v as Role)} aria-label={tr(s.whoTitle)} className="mt-3 space-y-3">
            {ROLES.map((r) => (
              <label
                key={r}
                className="flex min-h-20 cursor-pointer items-center gap-4 rounded-2xl border-2 border-line bg-white p-4 has-[[data-checked]]:border-indigo has-[[data-checked]]:bg-indigo-wash"
              >
                <Radio.Root value={r} className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink/25 data-[checked]:border-indigo">
                  <Radio.Indicator className="size-3 rounded-full bg-indigo" />
                </Radio.Root>
                <span>
                  <span className="block font-display text-lg font-semibold">{tr(s.roles[r].t)}</span>
                  <span className="block text-ink-soft">{tr(s.roles[r].d)}</span>
                </span>
              </label>
            ))}
          </RadioGroup>
          <button type="button" onClick={() => setStep("details")} className="mt-6 min-h-13 w-full rounded-full bg-indigo text-lg font-semibold text-white hover:bg-indigo-ink">
            {tr(s.next)}
          </button>
          <p className="mt-8 text-center">
            {tr(s.have)}{" "}
            <Link href={next === "/" ? "/login" : `/login?next=${encodeURIComponent(next)}`} className="font-semibold text-indigo-ink underline underline-offset-4">
              {tr(t.nav.login)}
            </Link>
          </p>
        </>
      )}

      {step === "details" && (
        <>
          <h1 className="display mt-1 text-4xl font-bold">{tr(s.roles[role].t)}</h1>
          <p className="mt-2 text-ink-soft">{tr(s.roles[role].d)}</p>
          <div className="mt-6">
            <PhoneOtp
              idPrefix="signup"
              submitLabel={role === "parent" ? tr(s.next) : tr(s.finish)}
              canSend={() => {
                setNameTried(true);
                if (!name.trim()) {
                  document.getElementById("signup-name")?.focus();
                  return false;
                }
                return true;
              }}
              extra={
                <Field
                  id="signup-name"
                  label={tr(nameLabel)}
                  value={name}
                  onChange={setName}
                  autoComplete={role === "org" ? "organization" : "name"}
                  error={nameTried && !name.trim() ? tr(s.errName) : undefined}
                />
              }
              onVerified={(phone) => {
                signIn({ phone, role: role === "student" ? "student" : "parent", name: name.trim() });
                setStep(role === "parent" ? "child" : "done");
              }}
            />
          </div>
          <div className="mt-6 space-y-5">
            <OrLine />
            <SocialButtons
              onSignIn={(pr) => {
                signIn({ phone: "01700000000", role: role === "student" ? "student" : "parent", name: name.trim() || (pr === "google" ? "Google" : "Facebook") });
                setStep(role === "parent" ? "child" : "done");
              }}
            />
          </div>
          <p className="mt-5 text-sm text-ink-soft">{tr(s.terms)}</p>
          {!ROLES.includes(as) && (
            <button type="button" onClick={() => setStep("who")} className="mt-4 min-h-11 font-semibold text-ink-soft hover:text-ink">
              {tr(auth.back)}
            </button>
          )}
        </>
      )}

      {step === "child" && (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setChildTried(true);
            if (!child.name.trim()) return document.getElementById("child-name")?.focus();
            setStep("done");
          }}
        >
          <h1 className="display mt-1 text-4xl font-bold">{tr(s.childTitle)}</h1>
          <p className="mt-2 text-ink-soft">{tr(s.childSub)}</p>
          <div className="mt-6 space-y-5">
            <Field
              id="child-name"
              label={tr(s.childName)}
              value={child.name}
              onChange={(v) => setChild((c) => ({ ...c, name: v }))}
              error={childTried && !child.name.trim() ? tr(s.errChild) : undefined}
            />
            <fieldset>
              <legend className="font-semibold">{tr(s.childClass)}</legend>
              <RadioGroup value={child.age} onValueChange={(v) => setChild((c) => ({ ...c, age: v as AgeKey }))} className="mt-2 grid grid-cols-2 gap-2">
                {ages.map((a) => (
                  <label
                    key={a.key}
                    className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 border-line bg-white px-3 text-center font-medium has-[[data-checked]]:border-indigo has-[[data-checked]]:bg-indigo-wash has-[[data-checked]]:text-indigo-ink"
                  >
                    <Radio.Root value={a.key} className="sr-only">
                      <Radio.Indicator />
                    </Radio.Root>
                    {tr(a.label)}
                  </label>
                ))}
              </RadioGroup>
            </fieldset>
          </div>
          <button type="submit" className="mt-6 min-h-13 w-full rounded-full bg-indigo text-lg font-semibold text-white hover:bg-indigo-ink">
            {tr(s.finish)}
          </button>
          <button type="button" onClick={() => setStep("done")} className="mt-2 min-h-11 w-full font-semibold text-ink-soft hover:text-ink">
            {tr(s.skip)}
          </button>
        </form>
      )}

      {step === "done" && (
        <div className="text-center" role="status">
          <span className="mx-auto grid size-20 place-items-center rounded-full bg-leaf-ink text-white">
            <CheckIcon className="size-10" />
          </span>
          <h1 className="display mt-6 text-4xl font-bold">{tr(s.doneTitle)}</h1>
          <p className="mt-2 text-lg text-ink-soft">{role === "org" ? tr(s.orgDone) : tr(s.doneBody)}</p>
          <Link
            href={role === "org" ? "/pricing?for=institutions" : next === "/" ? "/contests" : next}
            className="mt-8 flex min-h-13 w-full items-center justify-center rounded-full bg-indigo text-lg font-semibold text-white hover:bg-indigo-ink"
          >
            {role === "org" ? tr(s.seePlans) : tr(t.hero.searchBtn)}
          </Link>
        </div>
      )}
    </AuthShell>
  );
}

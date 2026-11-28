"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon, HandshakeIcon, LockIcon, TeamIcon } from "@/components/icons";
import { contests, invitationsPage as p, myInvitations, num, type InviteKind, type InviteState } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { AccountPage, AIcon, useToast } from "./account-bits";

const kindIcon: Record<InviteKind, React.ReactNode> = {
  team: <TeamIcon className="size-6" />,
  school: <HandshakeIcon className="size-6" />,
  private: <AIcon name="invitations" className="size-6" />,
};

export function InvitationsPage() {
  const { tr, lang } = useHome();
  const [states, setStates] = useState<Record<string, InviteState>>(() => Object.fromEntries(myInvitations.map((i) => [i.id, i.state])));
  const toast = useToast();
  const pending = myInvitations.filter((i) => states[i.id] === "pending");
  const past = myInvitations.filter((i) => states[i.id] !== "pending");

  const answer = (id: string, s: InviteState) => {
    setStates((x) => ({ ...x, [id]: s }));
    // Declining is easy to regret, so it can be undone for a few seconds
    toast.show(
      tr(s === "accepted" ? p.acceptedToast : p.declinedToast),
      () => setStates((x) => ({ ...x, [id]: "pending" })),
      tr(p.undo),
    );
  };

  return (
    <AccountPage title={p.title} sub={p.sub}>
      <p className="flex items-start gap-2 rounded-2xl bg-honey-wash p-4 text-honey-ink">
        <LockIcon className="mt-0.5 size-4 shrink-0" />
        {tr(p.safety)}
      </p>

      <section aria-labelledby="pending-title" className="mt-8">
        <h2 id="pending-title" className="font-display text-2xl font-semibold">
          {tr(p.pending)} <span className="text-ink-soft">({num(pending.length, lang)})</span>
        </h2>
        {pending.length ? (
          <ul className="mt-4 space-y-3">
            {pending.map((i) => (
              <li key={i.id}>
                <InviteCard i={i} state={states[i.id]} onAnswer={(s) => answer(i.id, s)} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-3xl border-2 border-dashed border-line px-6 py-10 text-center">
            <p className="font-display text-xl font-semibold">{tr(p.none)}</p>
            <p className="mt-1 text-ink-soft">{tr(p.noneBody)}</p>
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section aria-labelledby="past-title" className="mt-10">
          <h2 id="past-title" className="font-display text-2xl font-semibold">
            {tr(p.past)}
          </h2>
          <ul className="mt-4 space-y-3">
            {past.map((i) => (
              <li key={i.id}>
                <InviteCard i={i} state={states[i.id]} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {toast.view}
    </AccountPage>
  );
}

function InviteCard({ i, state, onAnswer }: { i: (typeof myInvitations)[number]; state: InviteState; onAnswer?: (s: InviteState) => void }) {
  const { tr } = useHome();
  const c = i.contest ? contests.find((x) => x.id === i.contest) : undefined;
  const done = state !== "pending";
  return (
    <article className={`flex flex-col gap-4 rounded-3xl p-4 ring-1 sm:flex-row sm:items-center sm:p-5 ${done ? "bg-paper ring-line" : "bg-white ring-indigo/30"}`}>
      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${done ? "bg-white text-ink-soft" : "bg-indigo-wash text-indigo-ink"}`}>{kindIcon[i.kind]}</span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-indigo-ink">
          {tr(p.kind[i.kind])} · <span className="font-medium text-ink-soft">{tr(i.when)}</span>
        </p>
        <p className="mt-1">
          <strong>{tr(i.from)}</strong> <span className="text-ink-soft">({tr(i.role)})</span> {tr(i.what)}
        </p>
        {c && <p className="mt-1 font-display text-lg font-semibold">{tr(c.title)}</p>}
        {!done && i.expires && <p className="mt-1 text-sm text-ink-soft">{tr(i.expires)}</p>}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {done ? (
          <>
            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold ${state === "accepted" ? "bg-leaf/15 text-leaf-ink" : "bg-line text-ink-soft"}`}>
              {state === "accepted" && <CheckIcon className="size-3.5" />}
              {tr(state === "accepted" ? p.accepted : p.declined)}
            </span>
            {state === "accepted" && c && (
              <Link href={`/contests/${c.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold hover:border-ink/40">
                {tr(p.viewContest)}
              </Link>
            )}
          </>
        ) : (
          <>
            <button type="button" onClick={() => onAnswer?.("accepted")} className="min-h-11 rounded-full bg-indigo px-5 font-semibold text-white hover:bg-indigo-ink">
              {tr(p.accept)}
            </button>
            <button type="button" onClick={() => onAnswer?.("declined")} className="min-h-11 rounded-full px-4 font-semibold text-ink-soft hover:bg-paper hover:text-ink">
              {tr(p.decline)}
            </button>
          </>
        )}
      </div>
    </article>
  );
}

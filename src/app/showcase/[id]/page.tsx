import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntryPage } from "@/components/pages/entry-page";
import { showcaseDetails, showcaseEntries } from "@/lib/content";

export function generateStaticParams() {
  return showcaseEntries.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/showcase/[id]">): Promise<Metadata> {
  const { id } = await params;
  const d = showcaseDetails[id];
  return d ? { title: `${d.title.bn} | বিজয়ী (Beejoyi)`, description: d.about.bn } : {};
}

async function Detail({ params }: { params: PageProps<"/showcase/[id]">["params"] }) {
  const { id } = await params;
  if (!showcaseEntries.some((e) => e.id === id)) notFound();
  return <EntryPage key={id} id={id} />;
}

// params are read inside Suspense so navigation between entries stays instant.
export default function Page({ params }: PageProps<"/showcase/[id]">) {
  return (
    <Suspense fallback={<main className="min-h-screen" />}>
      <Detail params={params} />
    </Suspense>
  );
}

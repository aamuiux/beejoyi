import type { Metadata } from "next";
import { Suspense } from "react";
import { PartnersPage } from "@/components/pages/partners-page";

export const metadata: Metadata = {
  title: "পার্টনার হোন | বিজয়ী (Beejoyi)",
  description: "আপনার নামে কনটেস্ট স্পন্সর করুন, পুরস্কার দিন বা শেখার কনটেন্ট তৈরি করুন।",
};

export default function Page() {
  return (
    <Suspense>
      <PartnersPage />
    </Suspense>
  );
}

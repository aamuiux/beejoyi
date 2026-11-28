import type { Metadata } from "next";
import { Suspense } from "react";
import { PricingPage } from "@/components/pages/pricing-page";

export const metadata: Metadata = {
  title: "প্রাইসিং | বিজয়ী (Beejoyi)",
  description: "শিক্ষার্থী আর অভিভাবকদের জন্য ফ্রি; স্কুল, ক্লাব আর ব্র্যান্ডের জন্য সহজ প্ল্যান।",
};

export default function Page() {
  return (
    <Suspense>
      <PricingPage />
    </Suspense>
  );
}

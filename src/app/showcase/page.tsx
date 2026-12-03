import type { Metadata } from "next";
import { Suspense } from "react";
import { ShowcasePage } from "@/components/pages/showcase-page";

export const metadata: Metadata = {
  title: "শোকেস | বিজয়ী (Beejoyi)",
  description: "বাংলাদেশের শিক্ষার্থীদের সেরা কাজ, বিচারকদের নম্বরে বাছাই করা।",
};

export default function Page() {
  // The page reads its filters from the URL, so it renders behind Suspense
  return (
    <Suspense>
      <ShowcasePage />
    </Suspense>
  );
}

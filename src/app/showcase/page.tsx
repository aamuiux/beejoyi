import type { Metadata } from "next";
import { ShowcasePage } from "@/components/pages/showcase-page";

export const metadata: Metadata = {
  title: "শোকেস | বিজয়ী (Beejoyi)",
  description: "বাংলাদেশের শিক্ষার্থীদের সেরা কাজ, বিচারকদের নম্বরে বাছাই করা।",
};

export default function Page() {
  return <ShowcasePage />;
}

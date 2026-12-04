import type { Metadata } from "next";
import { NotFoundPage } from "@/components/pages/not-found-page";

export const metadata: Metadata = {
  title: "পাতা পাওয়া যায়নি | বিজয়ী (Beejoyi)",
};

export default function NotFound() {
  return <NotFoundPage />;
}

import type { Metadata } from "next";
import { EducationPage } from "@/components/pages/education-page";

export const metadata: Metadata = {
  title: "শিক্ষাপ্রতিষ্ঠানের জন্য | বিজয়ী (Beejoyi)",
  description: "স্কুল আর কলেজের সহশিক্ষা কার্যক্রম সহজে চালান।",
};

export default function Page() {
  return <EducationPage />;
}

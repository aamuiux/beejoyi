import type { Metadata } from "next";
import { BrandsPage } from "@/components/pages/brands-page";

export const metadata: Metadata = {
  title: "ব্র্যান্ডের জন্য | বিজয়ী (Beejoyi)",
  description: "কনটেস্ট স্পন্সর ও চালু করুন, আসল মানুষের সাথে যুক্ত হোন।",
};

export default function Page() {
  return <BrandsPage />;
}

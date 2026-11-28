import type { Metadata } from "next";
import { MentorsPage } from "@/components/home/mentors";

export const metadata: Metadata = {
  title: "বিচারক ও মেন্টর | বিজয়ী (Beejoyi)",
  description: "বিজয়ীর কনটেস্টের বিচারক আর মেন্টরদের সাথে পরিচিত হও।",
};

export default function Page() {
  return <MentorsPage />;
}

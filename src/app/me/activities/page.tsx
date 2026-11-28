import type { Metadata } from "next";
import { ActivitiesPage } from "@/components/account/activities-page";

export const metadata: Metadata = {
  title: "আমার অ্যাক্টিভিটি | বিজয়ী (Beejoyi)",
};

export default function Page() {
  return <ActivitiesPage />;
}

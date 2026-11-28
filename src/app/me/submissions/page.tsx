import type { Metadata } from "next";
import { SubmissionsPage } from "@/components/account/submissions-page";

export const metadata: Metadata = {
  title: "আমার জমা | বিজয়ী (Beejoyi)",
};

export default function Page() {
  return <SubmissionsPage />;
}

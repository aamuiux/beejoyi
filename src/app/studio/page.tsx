import type { Metadata } from "next";
import { StudioPage } from "@/components/account/studio-page";

export const metadata: Metadata = {
  title: "বিজয়ী স্টুডিও | বিজয়ী (Beejoyi)",
};

export default function Page() {
  return <StudioPage />;
}

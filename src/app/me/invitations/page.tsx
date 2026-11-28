import type { Metadata } from "next";
import { InvitationsPage } from "@/components/account/invitations-page";

export const metadata: Metadata = {
  title: "আমন্ত্রণ | বিজয়ী (Beejoyi)",
};

export default function Page() {
  return <InvitationsPage />;
}

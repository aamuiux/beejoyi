import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupPage } from "@/components/pages/auth-pages";

export const metadata: Metadata = {
  title: "ফ্রি সাইন আপ | বিজয়ী (Beejoyi)",
};

export default function Page() {
  return (
    <Suspense>
      <SignupPage />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginPage } from "@/components/pages/auth-pages";

export const metadata: Metadata = {
  title: "লগ ইন | বিজয়ী (Beejoyi)",
};

export default function Page() {
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  );
}

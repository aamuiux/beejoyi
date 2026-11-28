import type { Metadata } from "next";
import { GamesPage } from "@/components/pages/games-page";

export const metadata: Metadata = {
  title: "গেম | বিজয়ী (Beejoyi)",
  description: "সাইন-আপ ছাড়াই খেলো: ২০৪৮, গোমোকু, মানকালা আর আরও। প্রতি সপ্তাহে নতুন লিডারবোর্ড।",
};

export default function Page() {
  return <GamesPage />;
}

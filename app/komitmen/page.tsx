import type { Metadata } from "next";
import KomitmenPageContent from "@/components/KomitmenPageContent";

export const metadata: Metadata = {
  title: "Komitmen | Pancasila dalam Budaya",
  description: "Pilih satu komitmen bijak bermedia dan bagikan ajakan menjaga budaya serta informasi.",
};

export default function KomitmenPage() {
  return <KomitmenPageContent />;
}

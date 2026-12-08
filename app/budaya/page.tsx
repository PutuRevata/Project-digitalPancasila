import type { Metadata } from "next";
import BudayaPageContent from "@/components/BudayaPageContent";

export const metadata: Metadata = {
  title: "Budaya Bali | Pancasila dalam Budaya",
  description: "Mengenali kearifan Bali membantu kita membawa nilai Pancasila ke dalam cara merawat dan membagikan budaya di ruang digital.",
};

export default function BudayaPage() {
  return <BudayaPageContent />;
}

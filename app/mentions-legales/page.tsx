import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LegalNoticesContent from "./LegalNoticesContent";

export const metadata: Metadata = {
  title: "Mentions Légales - Valentin Gil",
  description: "Mentions légales et informations légales du site vgil.fr",
};

export default function MentionsLegales() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#151515] flex flex-col">
      <Navbar />
      <LegalNoticesContent />
      <Footer />
    </main>
  );
}

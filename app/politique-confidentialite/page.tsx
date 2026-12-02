import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Politique de Confidentialité - Valentin Gil",
  description:
    "Politique de confidentialité et traitement des données personnelles sur vgil.fr",
};

export default function Confidentialite() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#151515] flex flex-col">
      <Navbar />
      <PrivacyPolicyContent />
      <Footer />
    </main>
  );
}

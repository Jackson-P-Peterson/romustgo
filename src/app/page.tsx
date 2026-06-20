"use client";

import { useState, useCallback } from "react";
import { SiteBackground } from "@/components/SiteBackground";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Sections } from "@/components/Sections";
import { Footer } from "@/components/Footer";
import { PetitionModal } from "@/components/PetitionModal";
import { Toast } from "@/components/Toast";

const INITIAL_PETITION_COUNT = 4872;

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [petitionCount, setPetitionCount] = useState(INITIAL_PETITION_COUNT);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("You're signed.");
  const [toastSubtext, setToastSubtext] = useState(
    "Thank you. Your voice matters. Share this with 3 friends."
  );

  const showToast = useCallback((message: string, subtext: string, duration = 6000) => {
    setToastMessage(message);
    setToastSubtext(subtext);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), duration);
  }, []);

  const openPetition = useCallback(() => setModalOpen(true), []);

  const handlePetitionSubmit = useCallback(async () => {
    setPetitionCount((c) => c + 1);
    showToast(
      "You're signed.",
      "Thank you. Your voice matters. Share this with 3 friends."
    );
  }, [showToast]);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Link copied.", "Paste it anywhere to spread the word.", 4000);
    } catch {
      // fallback silently
    }
  }, [showToast]);

  return (
    <>
      <SiteBackground />
      <Navigation onSignPetition={openPetition} />
      <main className="relative z-10">
        <Hero onSignPetition={openPetition} />
        <Sections
          petitionCount={petitionCount}
          onSignPetition={openPetition}
          onCopyLink={handleCopyLink}
        />
      </main>
      <Footer />
      <PetitionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handlePetitionSubmit}
      />
      <Toast
        message={toastMessage}
        subtext={toastSubtext}
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </>
  );
}

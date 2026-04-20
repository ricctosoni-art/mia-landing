"use client";

import { useState } from "react";
import Image from "next/image";

const heroImage = "https://www.figma.com/api/mcp/asset/5961c47d-4487-4e93-adb1-e239d4c75ccf";
const logoImage = "https://www.figma.com/api/mcp/asset/24e44aa5-1eb7-4517-9f08-694c3bc73894";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      setSubmitted(true);
    } else {
      const data = await res.json();
      alert(data.error || "Qualcosa è andato storto, riprova.");
    }
  };

  return (
    <main className="bg-[#e6e3da] min-h-screen flex flex-col items-center py-[73px] pb-[161px] gap-[48px]">

      {/* Logo */}
      <div className="relative h-[45px] w-[98px] shrink-0">
        <Image src={logoImage} alt="Logo" fill className="object-contain" unoptimized />
      </div>

      {/* Hero Section */}
      <section className="relative w-full max-w-[1440px] h-[532px] overflow-hidden shrink-0">
        <img
          src={heroImage}
          alt="Baita alpina"
          className="absolute w-full max-w-none h-[157.49%] left-[-1.37%] top-[-55.08%]"
        />
        <div className="absolute inset-0 flex items-end justify-center pb-16 px-4">
          <h1 className="font-[family-name:var(--font-inter)] font-extrabold text-white text-center text-[64px] leading-tight max-w-[792px]">
            Il tuo prodotto è autentico. Il tuo brand racconta la stessa cosa?
          </h1>
        </div>
      </section>

      {/* Testo informativo */}
      <section className="flex flex-col gap-[50px] items-center text-center w-[674px] max-w-full px-6">
        <p className="font-[family-name:var(--font-inter)] font-semibold text-black text-[24px] leading-normal">
          Molti operatori del mondo alpino hanno qualcosa di raro, una storia,
          un territorio, una qualità costruita in anni. Ma fuori dalla loro
          valle, quel valore non si vede. Il brand dovrebbe farlo vedere. Spesso
          non lo fa.
        </p>
        <p className="font-[family-name:var(--font-inter)] font-normal text-black text-[24px] leading-normal">
          Se hai mai pensato &ldquo;dovrei fare qualcosa con la comunicazione&rdquo; e
          rimandato, se ti sei confrontato con un competitor che sembra più
          professionale ma fa meno di te, se fai fatica a spiegare in una frase
          sola cosa ti distingue, il problema ha un nome preciso.
        </p>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center gap-[26px] w-[366px] max-w-full px-6">
        <h2 className="font-[family-name:var(--font-inter)] font-semibold text-black text-[24px] text-center leading-normal">
          Scarica la checklist gratuita.
          <br />
          Scopri dove il tuo brand ti sta frenando.
        </h2>

        {submitted ? (
          <div className="text-[#5a935e] font-semibold text-xl py-4">
            Grazie! Controlla la tua e-mail.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-[18px] items-center w-full">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Inserisci la tua e-mail"
              required
              className="w-full bg-white border border-[#d4d0c4] rounded-[13px] px-[34px] py-[24px] text-sm font-semibold text-[#ada898] placeholder-[#ada898] focus:outline-none focus:ring-2 focus:ring-[#5a935e] focus:text-black transition"
            />
            <button
              type="submit"
              className="w-full bg-[#5a935e] text-white font-bold text-[16px] tracking-[0.48px] uppercase rounded-[13px] px-[34px] py-[24px] hover:bg-[#4a7d4e] transition-colors cursor-pointer"
            >
              Voglio la checklist
            </button>
          </form>
        )}

        <p className="font-[family-name:var(--font-inter)] font-semibold text-[#c0bdb5] text-[11px] text-center">
          Niente spam. Solo contenuti sul brand per il mondo alpino.
        </p>
      </section>
    </main>
  );
}

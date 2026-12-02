"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FloatingDecoration } from "./ui/FloatingDecoration";
import { siteConfig } from "../config/invitation";

import { DannysCard } from "@/components/DannysCard";
export function Footer() {
  return (
    <footer className="relative py-6 md:py-8 bg-[#fbeede] flex flex-col items-center justify-center overflow-hidden border-t border-[#fbeede]/20 w-full">

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(251, 238, 222,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(251, 238, 222,0.01)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none z-0 opacity-60" />

      {/* Background Glows */}
      <div className="absolute top-0 right-[5%] w-32 h-32 bg-[#fbeede]/5 rounded-full blur-2xl pointer-events-none z-0" />
      <div className="absolute bottom-0 left-[5%] w-32 h-32 bg-transparent rounded-full blur-2xl pointer-events-none z-0" />

      {/* Decorative Ornaments */}
      <FloatingDecoration
        src="/images/decorativas_v2/telefono.png"
        alt="Telefono"
        className="top-[-1%] left-[-5%] w-36 h-36 md:w-48 md:h-48 opacity-50 pointer-events-none z-0"
        animationStyle="float"
      />
      <FloatingDecoration
        src="/images/decorativas_v2/flor_roja.png"
        alt="Flor Roja"
        className="bottom-[-12%] right-[-6%] w-36 h-36 md:w-48 md:h-48 opacity-50 pointer-events-none z-0"
        animationStyle="float"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5">

        {/* Left: Client Name */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-0.5">
          <div className="flex items-center gap-2">
            <span className="font-sans text-[8px] md:text-[9px] text-[#380104] tracking-[0.35em] uppercase font-bold">
              Exclusive Pass
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#fbeede]" />
          </div>

          <h2 className="font-pinyon text-5xl sm:text-5xl text-[#380104] leading-none my-0.5 select-none">
            {siteConfig.client.name}
          </h2>

          <p className="font-sans text-[9px] md:text-[10px] text-[#6E7E75] tracking-[0.25em] font-bold uppercase mt-0.5">
            no dejes que te lo cuenten
          </p>
        </div>

        {/* Right: Contact Designer minimal glass card */}
        <DannysCard contactHref="https://wa.me/59168183484?text=Hola%20Daniela!%20Me%20gustaría%20saber%20más%20sobre%20tus%20diseños%20de%20invitaciones%20digitales." ink="#FAF4EA" label="#fbeede" surface="rgba(56,1,4,0.85)" border="rgba(251,238,222,0.25)" button="#FAF4EA" buttonText="#380104" glass />

      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import { FaPhone, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { CONTACT_TEL, WHATSAPP_URL } from "@/lib/constant/leads";
import { submitLead } from "@/lib/lead";

type Mode = "whatsapp" | "call";


export default function FloatingCta() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("whatsapp");
  const [number, setNumber] = useState("");

  const openMode = (m: Mode) => {
    setMode(m);
    setOpen(true);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!number.trim()) return;
    await submitLead("floating-cta", { phone: number.trim() });
    window.location.href = mode === "whatsapp" ? WHATSAPP_URL : CONTACT_TEL;
  };

  return (
    <>
      <div className="fixed left-4 bottom-2 flex flex-col gap-2 z-60">
        <button
          type="button"
          onClick={() => openMode("whatsapp")}
          aria-label="WhatsApp"
          className="size-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <FaWhatsapp size={20} />
        </button>
        <button
          type="button"
          onClick={() => openMode("call")}
          aria-label="Call"
          className="size-12  rounded-full bg-[#FF8A5C] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <FaPhoneAlt size={20} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-70">
          <button
            type="button"
            className="absolute inset-0 z-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-0 z-10 flex items-center justify-center p-6 md:p-10">
            <div className="relative bg-[#FFF4DE] border-2 border-[#132B3F] rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl text-[#132B3F]">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute top-4 right-4 text-[#132B3F]/50 hover:text-[#132B3F] transition-colors"
              >
                ×
              </button>
              <h3 className="text-lg font-black tracking-tight mb-2">
                {mode === "whatsapp" ? "WhatsApp us" : "Request a call"}
              </h3>
              <p className="mt-2 text-sm text-[#132B3F]/70 mb-5">
                Drop your number — we&rsquo;ll connect you.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <label
                  htmlFor="floating-cta-phone"
                  className="text-xs font-bold tracking-wider uppercase text-[#132B3F]/70"
                >
                  Your phone number <span className="text-[#FF8A5C]">*</span>
                </label>
                <input
                  id="floating-cta-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91"
                  value={number}
                  onChange={(event) => setNumber(event.target.value)}
                  className="rounded-xl border-2 border-[#132B3F]/15 bg-white px-4 py-3 text-base text-[#132B3F] outline-none focus-visible:border-[#FF8A5C]/50"
                />
                <Button
                  type="submit"
                  className="bg-[#132B3F] text-[#FFF4DE] font-bold text-sm tracking-[0.14em] uppercase px-6 py-2.5 hover:bg-[#FF8A5C] transition-colors"
                >
                  {mode === "whatsapp" ? "Send via WhatsApp" : "Request call"}
                </Button>
              </form>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-2 text-xs font-bold tracking-wider uppercase text-[#132B3F]/40 hover:text-[#132B3F] underline-offset-4"
              >
                Skip
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import LeadForm from "@/components/LeadForm";

const STORAGE_KEY = "sensmedia:visit-popup:dismissed";

export default function VisitPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setOpen(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEY, "1");
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, handleClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-100">
      <button
        type="button"
        className="absolute inset-0 z-0 bg-black/35 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="absolute inset-0 z-10 flex items-center justify-center p-6 md:p-12 ">
        <div className="relative   bg-[#FFF4DE] border-2 border-[#132B3F] rounded-2xl p-6 md:p-10 max-w-xl w-auto shadow-2xl text-[#132B3F] ">
          <div className="max-h-[500px] overflow-y-scroll px-2">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close popup"
              className="absolute top-4 cursor-pointer right-4 text-[#132B3F]/50 hover:text-[#132B3F] transition-colors"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close</span>
            </button>
            <h3 className="text-xl font-black tracking-tight ">
              Let&rsquo;s start your project
            </h3>

            <LeadForm source="visit-popup" />
          </div>
        </div>
      </div>
    </div>
  );
}

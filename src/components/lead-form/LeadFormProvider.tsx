"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import LeadFormModal from "./LeadFormModal";

type LeadFormContextValue = {
  isOpen: boolean;
  source: string;
  open: (source: string) => void;
  close: () => void;
};

const LeadFormContext = createContext<LeadFormContextValue | null>(null);

export function LeadFormProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("desconhecido");

  const open = useCallback((src: string) => {
    setSource(src);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, source, open, close }), [isOpen, source, open, close]);

  return (
    <LeadFormContext.Provider value={value}>
      {children}
      {isOpen && <LeadFormModal />}
    </LeadFormContext.Provider>
  );
}

export function useLeadForm() {
  const ctx = useContext(LeadFormContext);
  if (!ctx) throw new Error("useLeadForm precisa estar dentro de LeadFormProvider");
  return ctx;
}

"use client";

import { useEffect, useState } from "react";
import { useLeadForm } from "./LeadFormProvider";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

type Status = "idle" | "submitting" | "success" | "error";

export default function LeadFormModal() {
  const { source, close } = useLeadForm();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Este componente só é montado enquanto o modal está aberto (ver LeadFormProvider),
  // então o estado (status, errorMsg) já nasce em "idle" a cada abertura.
  useEffect(() => {
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      business: String(data.get("business") || "").trim(),
      source,
      page: typeof window !== "undefined" ? window.location.href : "",
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || "Não foi possível enviar agora.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Não foi possível enviar agora.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
        {status === "success" ? (
          <div className="text-center py-4">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-extrabold text-ink-900 mb-2">Recebido!</h3>
            <p className="text-ink-400 text-[15px] leading-relaxed mb-6">
              Vou te chamar no WhatsApp pra combinarmos o melhor horário do seu diagnóstico
              gratuito.
            </p>
            <button
              onClick={close}
              className="rounded-full bg-brand-500 px-6 py-3 font-bold text-white cursor-pointer hover:bg-brand-600"
            >
              Fechar
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-xl font-extrabold text-ink-900">
                Quero meu diagnóstico gratuito
              </h3>
              <button
                aria-label="Fechar"
                onClick={close}
                className="text-ink-200 hover:text-ink-600 cursor-pointer text-xl leading-none p-1 -mt-1 -mr-1"
              >
                ✕
              </button>
            </div>
            <p className="text-[15px] text-ink-400 mb-5">
              30 minutos, direto comigo. Preencha e eu te chamo no WhatsApp pra marcar o melhor
              horário.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              />
              <Field label="Nome" name="name" required autoComplete="name" />
              <Field
                label="WhatsApp"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(11) 91234-5678"
              />
              <Field
                label="E-mail"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="opcional"
              />
              <div className="flex flex-col gap-1">
                <label htmlFor="business" className="text-[13px] font-semibold text-ink-600">
                  Conte rapidamente sobre seu negócio
                </label>
                <textarea
                  id="business"
                  name="business"
                  rows={3}
                  placeholder="o que você vende, e o que te trouxe até aqui"
                  className="resize-none rounded-xl border border-neutral-200 px-4 py-3 text-[15px] outline-none focus:border-brand-500"
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-600 -mt-1">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-500 py-3.5 font-bold text-white hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  "Enviando…"
                ) : (
                  <>
                    Quero meu diagnóstico gratuito
                    <WhatsAppIcon />
                  </>
                )}
              </button>
              <p className="text-center text-xs text-ink-200">
                Sem SDR, sem compromisso. Seus dados só são usados pra esse contato.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-[13px] font-semibold text-ink-600">
        {label}
        {required ? "" : " (opcional)"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="rounded-xl border border-neutral-200 px-4 py-3 text-[15px] outline-none focus:border-brand-500"
      />
    </div>
  );
}

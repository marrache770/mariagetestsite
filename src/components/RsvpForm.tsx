"use client";

import { useState, type FormEvent } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function RsvpForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(data: FormData): Record<string, string> {
    const errs: Record<string, string> = {};
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const guests = data.get("guests") as string;

    if (!name || name.trim().length < 2) {
      errs.name = "Veuillez entrer votre nom complet";
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Veuillez entrer une adresse email valide";
    }
    if (!guests || Number(guests) < 1 || Number(guests) > 6) {
      errs.guests = "Entre 1 et 6 invités";
    }
    return errs;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setState("submitting");

    await new Promise((r) => setTimeout(r, 1500));
    setState("success");
  }

  if (state === "success") {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)] sm:p-10">
        <div className="text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full border border-[#c8ae94] bg-[#f6f1e9]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8f5f3d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h3 className="font-serif text-2xl text-[#3f2d21]">Merci pour votre réponse</h3>
          <p className="mt-3 max-w-[38ch] leading-7 text-[#6d5542]">
            Nous avons bien reçu votre confirmation. Rendez-vous le 21 juin.
          </p>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-2xl border bg-[#f8f4ed] px-4 py-3 text-[#4f3a2a] outline-none transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] placeholder:text-[#ab9480] focus:ring-2 focus:ring-[#8f5f3d]/25";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)] sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm text-[#6d5542]">
            Nom complet
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Votre nom"
            className={`${inputBase} ${errors.name ? "border-[#c2624a] focus:border-[#c2624a]" : "border-[#dfcfbc] focus:border-[#8f5f3d]"}`}
          />
          {errors.name && <p className="text-xs text-[#c2624a]">{errors.name}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="guests" className="text-sm text-[#6d5542]">
            Nombre d&apos;invités
          </label>
          <input
            id="guests"
            name="guests"
            type="number"
            required
            min={1}
            max={6}
            placeholder="1"
            className={`${inputBase} ${errors.guests ? "border-[#c2624a] focus:border-[#c2624a]" : "border-[#dfcfbc] focus:border-[#8f5f3d]"}`}
          />
          {errors.guests && <p className="text-xs text-[#c2624a]">{errors.guests}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm text-[#6d5542]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="vous@email.com"
          className={`${inputBase} ${errors.email ? "border-[#c2624a] focus:border-[#c2624a]" : "border-[#dfcfbc] focus:border-[#8f5f3d]"}`}
        />
        {errors.email && <p className="text-xs text-[#c2624a]">{errors.email}</p>}
      </div>
      <div className="space-y-2">
        <label htmlFor="dietary" className="text-sm text-[#6d5542]">
          Restrictions alimentaires
        </label>
        <input
          id="dietary"
          name="dietary"
          type="text"
          placeholder="Végétarien, sans gluten, allergies..."
          className={`${inputBase} border-[#dfcfbc] focus:border-[#8f5f3d]`}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="text-sm text-[#6d5542]">
          Message <span className="text-[#ab9480]">(facultatif)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Un petit mot pour les mariés..."
          className={`${inputBase} border-[#dfcfbc] focus:border-[#8f5f3d]`}
        />
      </div>
      <button
        type="submit"
        disabled={state === "submitting"}
        className="group inline-flex items-center gap-3 rounded-full bg-[#8f5f3d] px-7 py-3 text-sm uppercase tracking-[0.15em] text-[#f8f4ed] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#7a5033] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state === "submitting" ? "Envoi en cours..." : "Confirmer ma présence"}
        <span className="flex size-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-px">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </button>
    </form>
  );
}

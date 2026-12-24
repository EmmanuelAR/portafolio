import type { Lang } from "./i18n";
import type { NicheId } from "./asesoriaLanding";

export interface DemoLine {
  from: "them" | "bot";
  text: string;
}

export const BUSINESSES: Record<Lang, Record<NicheId, { label: string; phrase: string }>> = {
  es: {
    clinicas: { label: "clínica dental", phrase: "una clínica dental" },
    tiendas: { label: "tienda", phrase: "una tienda" },
    servicios: { label: "servicios", phrase: "un negocio de servicios" },
  },
  en: {
    clinicas: { label: "dental clinic", phrase: "a dental clinic" },
    tiendas: { label: "shop", phrase: "a shop" },
    servicios: { label: "service", phrase: "a service business" },
  },
};

/** WhatsApp header identity for each illustrative chat. */
export const DEMO_CHAT: Record<
  Lang,
  Record<NicheId, { name: string; initials: string }>
> = {
  es: {
    clinicas: { name: "Clínica Sonrisa", initials: "CS" },
    tiendas: { name: "Boutique Luna", initials: "BL" },
    servicios: { name: "Contable CR", initials: "CR" },
  },
  en: {
    clinicas: { name: "Smile Dental", initials: "SD" },
    tiendas: { name: "Luna Boutique", initials: "LB" },
    servicios: { name: "CR Bookkeeping", initials: "CR" },
  },
};

export const DEMO_STATUS = {
  es: { online: "en línea", typing: "escribiendo…" },
  en: { online: "online", typing: "typing…" },
} as const;

export const DEMO_COMPOSER = {
  es: "Escribí un mensaje",
  en: "Type a message",
} as const;

export const DEMO_AUTOPLAY: Record<Lang, { pause: string; play: string }> = {
  es: { pause: "Pausar", play: "Pasar solos" },
  en: { pause: "Pause", play: "Play all" },
};

export const DEMO_REPLAY = { es: "Ver de nuevo", en: "Play again" } as const;

const SCRIPTS: Record<Lang, Record<NicheId, DemoLine[]>> = {
  es: {
    clinicas: [
      { from: "them", text: "Hola, ¿hay espacio para una cita hoy?" },
      {
        from: "bot",
        text: "Hola. Hoy hay espacio a las 3:00 p. m. y a las 5:30 p. m. ¿Cuál te queda mejor?",
      },
      { from: "them", text: "A las 3." },
      {
        from: "bot",
        text: "Listo. Quedó la cita a las 3:00 p. m. y te mando el recordatorio.",
      },
    ],
    tiendas: [
      { from: "them", text: "Hola, ¿la talla M en negro está disponible?" },
      { from: "bot", text: "Sí, queda una. ¿Te la aparto?" },
      { from: "them", text: "Sí, por favor." },
      { from: "bot", text: "Quedó apartada. El envío sale mañana." },
    ],
    servicios: [
      { from: "them", text: "Hola, pedí una cotización la semana pasada." },
      {
        from: "bot",
        text: "La tengo. Te la reenvío y el viernes te escribo para el seguimiento.",
      },
      { from: "them", text: "Dale, gracias." },
      { from: "bot", text: "Listo. Quedó el recordatorio del viernes." },
    ],
  },
  en: {
    clinicas: [
      { from: "them", text: "Hi, is there an opening for an appointment today?" },
      {
        from: "bot",
        text: "Hi. Today there is room at 3:00 p.m. and at 5:30 p.m. Which one works?",
      },
      { from: "them", text: "3:00." },
      {
        from: "bot",
        text: "Done. The appointment is at 3:00 p.m. and the reminder is set.",
      },
    ],
    tiendas: [
      { from: "them", text: "Hi, is the medium available in black?" },
      { from: "bot", text: "Yes, one is left. Want it held?" },
      { from: "them", text: "Yes, please." },
      { from: "bot", text: "It's held. Shipping goes out tomorrow." },
    ],
    servicios: [
      { from: "them", text: "Hi, I asked for a quote last week." },
      { from: "bot", text: "I have it. I'll resend it and follow up on Friday." },
      { from: "them", text: "Great, thanks." },
      { from: "bot", text: "Done. Friday's reminder is set." },
    ],
  },
};

export function demoScript(lang: Lang, id: NicheId): DemoLine[] {
  return SCRIPTS[lang][id];
}

export const DEMO_ORDER: NicheId[] = ["clinicas", "tiendas", "servicios"];

/** Timed steps for progress + playback (typing before each bot reply). */
export function demoStepCount(lang: Lang, id: NicheId): number {
  return demoScript(lang, id).reduce((n, line) => n + (line.from === "bot" ? 2 : 1), 0);
}

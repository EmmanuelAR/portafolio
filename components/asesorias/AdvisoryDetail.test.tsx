import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import AdvisoryDetail from "./AdvisoryDetail";
import { routeAdvisories } from "@/lib/advisoryRouting";
import { whatsappUrl } from "@/lib/asesorias";
import { CASE_ENTRIES, HERO_VIDEO_URL, SHOW_CASES, SUPPORT_HOURS, whatsappMessage } from "@/lib/asesoriaLanding";
import { personJsonLd } from "@/lib/meta";
import { getAdvisory } from "@/lib/asesorias";
import { publicPriceHit } from "@/lib/publicPrice";

const advisory = getAdvisory("el-empleado-que-no-se-cansa")!;
const INSTAGRAM_POST = HERO_VIDEO_URL;
const EMBED_SRC = "https://www.instagram.com/embed.js";
const REEL_POSTER = "/asesorias/reel-df3oZighBw8.jpg";
const PIXEL_ID = "123456789012345";
const HERO = "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de ___ y mi principal problema es ___.";
const EXPLORATORY =
  "Hola Emmanuel, quiero agendar una llamada exploratoria de 15 minutos. Mi negocio es: ___ y lo que más me quita tiempo es: ___";

function href(key: Parameters<typeof whatsappMessage>[1], lang: "es" | "en" = "es") {
  return whatsappUrl(whatsappMessage(lang, key));
}

type EmbedObserver = { callback: IntersectionObserverCallback };

function installIntersectionObserver() {
  const observers: EmbedObserver[] = [];
  class IO implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds = [];
    constructor(readonly callback: IntersectionObserverCallback) {
      observers.push(this);
    }
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  vi.stubGlobal("IntersectionObserver", IO);
  return observers;
}

function intersectAll(observers: EmbedObserver[], visible = true) {
  act(() => {
    for (const observer of observers) {
      observer.callback(
        [{ isIntersecting: visible } as IntersectionObserverEntry],
        observer as unknown as IntersectionObserver
      );
    }
  });
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
  delete process.env.NEXT_PUBLIC_ASESORIA_AB;
  delete process.env.NEXT_PUBLIC_GA4_ID;
  delete window.fbq;
  delete window.instgrm;
  document.querySelectorAll(`script[src="${EMBED_SRC}"]`).forEach((node) => node.remove());
  window.history.pushState({}, "", "/asesorias");
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("the landing follows the numbered order and hides cases", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Tu negocio puede hacer más, sin que vos tengás que trabajar más."
  );
  expect(screen.getByText(/Sin que tengás que programar/)).toBeInTheDocument();
  expect(screen.getByText("Asesoría personalizada · Implementación guiada · 7 días de acompañamiento")).toBeInTheDocument();
  expect(
    [...document.querySelectorAll("section")].map((node) => node.id).filter(Boolean)
  ).toEqual([
    "hero",
    "problemas",
    "demos",
    "sobre-emmanuel",
    "paquetes",
    "sesion",
    "como-empezar",
    "grok",
    "faq",
    "cta-final",
  ]);
  expect(SHOW_CASES).toBe(false);
  expect(CASE_ENTRIES.map((entry) => entry.key)).toEqual(["wilson-barbershop", "cerebox"]);
  expect(CASE_ENTRIES.every((entry) => entry.quote === "" && entry.metric === "" && entry.body === "")).toBe(true);
  expect(screen.queryByText("Resultados que van más allá de la tecnología.")).not.toBeInTheDocument();
  expect(screen.queryByText(/wilson-barbershop|cerebox/i)).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Escribime por WhatsApp" })).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /llamada exploratoria de 15/i })).not.toBeInTheDocument();
});

test("whatsapp buttons use the contextual prefilled messages", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  const primary = screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" });
  expect(primary.length).toBeGreaterThanOrEqual(6);
  const primaryHrefs = primary.map((node) => node.getAttribute("href"));
  expect(primaryHrefs.filter((value) => value === href("hero")).length).toBeGreaterThanOrEqual(2);
  expect(primaryHrefs).toContain(href("discovery"));
  expect(primaryHrefs).toContain(href("session"));
  expect(primaryHrefs).toContain(href("setup"));
  expect(primaryHrefs).toContain(href("monthly"));
  expect(whatsappMessage("es", "hero")).toBe(HERO);
  expect(whatsappMessage("es", "session")).toBe("Hola, quiero información sobre la Automation Session.");

  expect(screen.getByRole("link", { name: "Descubrí qué podés automatizar" })).toHaveAttribute("href", href("hero"));
  expect(screen.getByRole("link", { name: "Clínica dental" })).toHaveAttribute("href", "/asesorias/clinicas");
  expect(screen.getAllByRole("link", { name: "Ver qué incluye la asesoría" })[0]).toHaveAttribute("href", "#sesion");
  expect(screen.getAllByRole("link", { name: "Ver qué incluye la asesoría" })[0].className).not.toMatch(/\bbtn\b/);

  const calls = screen.getAllByRole("link", { name: "Agendar llamada exploratoria · 15 min" });
  expect(calls).toHaveLength(2);
  for (const call of calls) {
    expect(call).toHaveAttribute("href", href("exploratory"));
    expect(call.className).toMatch(/\bbtn-secondary\b/);
    expect(call.className).not.toMatch(/\bbtn-primary\b/);
  }
  expect(calls.map((node) => node.closest("section")?.id)).toEqual(["como-empezar", "cta-final"]);
  expect(whatsappMessage("es", "exploratory")).toBe(EXPLORATORY);
  expect(document.getElementById("como-empezar")).toHaveTextContent(
    "El pago es por SINPE Móvil o transferencia bancaria. Te pasamos los detalles y el diagnóstico por WhatsApp."
  );
  expect(document.body.innerHTML).not.toContain("docs.google.com");
  expect(document.body.innerHTML).not.toContain("DIAGNOSTIC_FORM");
  expect(document.getElementById("faq")).toHaveTextContent(
    "Escribinos por WhatsApp y te pasamos el detalle según tu negocio."
  );
});

test("demos, hours, bio projects, and the reel stay inside their rules", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  expect(screen.getAllByText("Ejemplo ilustrativo").length).toBeGreaterThan(0);
  for (const name of ["Clínica dental", "Tienda o boutique", "Negocio de servicios"]) {
    expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
  }
  expect(screen.getByText("Llevás citas, pagos y seguimientos a mano.")).toBeInTheDocument();
  expect(screen.getByText("Si te identificás con alguna, esta asesoría es para vos.")).toBeInTheDocument();
  expect(screen.getAllByText(new RegExp(SUPPORT_HOURS.es)).length).toBeGreaterThan(0);
  expect(screen.getByRole("heading", { level: 2, name: "La Business Automation Session" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Cómo empezar" })).toBeInTheDocument();
  expect(
    screen.getByText(
      "El pago es por SINPE Móvil o transferencia bancaria. Te pasamos los detalles y el diagnóstico por WhatsApp."
    )
  ).toBeInTheDocument();
  const session = document.getElementById("sesion");
  expect(session).toHaveTextContent("Recomendaciones y próximos pasos.");
  expect(session).toHaveTextContent("El consumo de API y las licencias de herramientas van aparte.");
  expect(session?.textContent?.match(/licencia/gi)).toHaveLength(1);
  const faq = document.getElementById("faq");
  expect(faq).toHaveTextContent(
    "Un ejemplo de tu proceso actual, las herramientas que usás con las cuentas abiertas y el principal problema. Nada de contraseñas."
  );
  expect(faq).not.toHaveTextContent("formulario lleno");
  expect(faq).toHaveTextContent("Sí. La Business Automation Session se contrata sola.");
  expect(faq).toHaveTextContent(
    "La sesión es de 90 minutos y salís con una primera automatización guiada, si el alcance lo permite."
  );
  expect(screen.queryByText(/próximamente|placeholder|secuencia por grabar/i)).not.toBeInTheDocument();
  expect(document.querySelectorAll("blockquote.instagram-media")).toHaveLength(1);
  expect(document.body.innerHTML).not.toContain("docs.google.com");

  const about = document.getElementById("sobre-emmanuel");
  const framezz = screen.getByRole("link", { name: "Studio Framezz" });
  expect(about).toContainElement(framezz);
  expect(framezz).toHaveAttribute("href", "https://studioframezz.com");
  expect(screen.getByRole("link", { name: "Cavos" })).toHaveAttribute("href", "https://cavos.xyz/");
  expect(about?.textContent).toMatch(/Soy Emmanuel Agüero, ingeniero en Sistemas/);
  expect(about?.textContent).toMatch(/Snap Finance/);
  expect(about?.textContent).not.toMatch(/Lumos|Go Stark Me/);
  expect(about?.textContent).not.toMatch(/40k|\$25|95m|ironman|12\+ eventos/i);
  expect(document.getElementById("demos")?.textContent).not.toMatch(/framezz/i);
  expect(document.getElementById("hero")?.textContent).not.toMatch(/framezz/i);

  const photos = screen.getAllByRole("img", { name: "Emmanuel Agüero dando una charla" });
  expect(photos).toHaveLength(1);
  expect(document.getElementById("hero")).not.toContainElement(photos[0]);
  expect(document.getElementById("sobre-emmanuel")).toContainElement(photos[0]);
  expect(photos[0]).toHaveAttribute("width", "1200");
  expect(photos[0]).toHaveAttribute("height", "1116");
  expect(photos[0].className).toContain("object-[center_35%]");
  expect(decodeURIComponent(photos[0].getAttribute("src") ?? "")).toContain("emmanuel-charla.webp");
  expect(screen.getByRole("heading", { level: 2, name: "Quién está detrás" })).toBeInTheDocument();
  expect(document.getElementById("hero")?.querySelector("blockquote.instagram-media")).not.toBeNull();
  expect(document.querySelector("video")).toBeNull();

  const quote = document.querySelector("blockquote.instagram-media");
  expect(quote).toHaveAttribute("data-instgrm-permalink", INSTAGRAM_POST);
  const reel = screen.getByRole("link", { name: "Ver el reel en Instagram" });
  expect(quote).toContainElement(reel);
  expect(decodeURIComponent(screen.getByRole("img", { name: /Miniatura del reel/ }).getAttribute("src") ?? "")).toContain(
    REEL_POSTER
  );

  expect(
    screen.getByText("Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.")
  ).toBeInTheDocument();
  const withoutDisclaimer = (document.body.textContent ?? "").replace(
    "Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.",
    ""
  );
  expect(withoutDisclaimer.toLowerCase()).not.toMatch(/oficial/);
  expect(document.body.textContent).not.toMatch(/spacex/i);
  expect(publicPriceHit(document.body.textContent ?? "")).toBeNull();
  expect(screen.getByRole("link", { name: "Material" })).toHaveAttribute("rel", "nofollow");
});

test("english keeps the same structure and the translated messages", () => {
  window.history.pushState({}, "", "/asesorias?lang=en");
  render(<AdvisoryDetail advisory={advisory} lang="en" />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Your business can do more, without you having to work more."
  );
  expect(screen.getAllByRole("link", { name: "I want to automate my business" }).length).toBeGreaterThanOrEqual(6);
  expect(screen.getAllByRole("link", { name: "Book an exploratory call · 15 min" })).toHaveLength(2);
  expect(screen.getAllByRole("link", { name: "Book an exploratory call · 15 min" })[0]).toHaveAttribute(
    "href",
    href("exploratory", "en")
  );
  expect(screen.getAllByRole("link", { name: "Book an exploratory call · 15 min" })[1].closest("section")?.id).toBe(
    "cta-final"
  );
  expect(
    screen.getByText(
      "Payment is by SINPE Móvil or bank transfer. We send you the details and the diagnosis on WhatsApp."
    )
  ).toBeInTheDocument();
  expect(document.getElementById("sesion")).toHaveTextContent("Recommendations and next steps.");
  expect(document.getElementById("sesion")).toHaveTextContent("API usage and tool licenses are separate.");
  expect(document.getElementById("faq")).toHaveTextContent(
    "The session is 90 minutes and you leave with a guided first automation, if the scope allows it."
  );
  expect(document.getElementById("faq")).not.toHaveTextContent("form filled");
  expect(screen.queryByRole("link", { name: "Escribime por WhatsApp" })).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Message me on WhatsApp" })).not.toBeInTheDocument();
  const without = (document.body.textContent ?? "").replace(
    "Independent service. Not an official service and not affiliated with any company.",
    ""
  );
  expect(without.toLowerCase()).not.toMatch(/\bofficial\b/);
  expect(publicPriceHit(document.body.textContent ?? "")).toBeNull();
});

test("buttons and the disclaimer are in the server HTML", () => {
  const html = renderToStaticMarkup(<AdvisoryDetail advisory={advisory} lang="es" />);
  expect(html).toContain(encodeURIComponent(HERO));
  expect(html).toContain(encodeURIComponent(EXPLORATORY));
  expect(html).toContain("Quiero automatizar mi negocio");
  expect(html).toContain("Agendar llamada exploratoria · 15 min");
  expect(html).not.toContain("Escribime por WhatsApp");
  expect(html).toContain("Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.");
  expect(html).toContain(INSTAGRAM_POST);
  expect(publicPriceHit(html)).toBeNull();
});

test("instagram embed.js loads when the reel scrolls into view", () => {
  const observers = installIntersectionObserver();
  const process = vi.fn();
  window.instgrm = { Embeds: { process } };
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  expect(document.querySelector(`script[src="${EMBED_SRC}"]`)).toBeNull();
  intersectAll(observers, false);
  expect(document.querySelector(`script[src="${EMBED_SRC}"]`)).toBeNull();
  intersectAll(observers, true);
  const script = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`);
  expect(script).not.toBeNull();
  act(() => {
    script!.dispatchEvent(new Event("load"));
  });
  expect(process).toHaveBeenCalled();
});

test("whatsapp clicks send Contact with a button id and stay no-ops without a pixel", () => {
  const silent = vi.fn();
  window.fbq = silent;
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  fireEvent.click(screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" })[0]);
  expect(silent).not.toHaveBeenCalled();

  process.env.NEXT_PUBLIC_META_PIXEL_ID = PIXEL_ID;
  const fbq = vi.fn();
  window.fbq = fbq;
  fireEvent.click(screen.getAllByRole("link", { name: "Agendar llamada exploratoria · 15 min" })[1]);
  const contacts = fbq.mock.calls.filter((call) => call[0] === "track" && call[1] === "Contact");
  expect(contacts.length).toBeGreaterThan(0);
  expect(contacts.at(-1)?.[2]).toMatchObject({ content_name: "final_secondary" });
  const custom = fbq.mock.calls.filter((call) => call[0] === "trackCustom" && call[1] === "cta_click");
  expect(custom.at(-1)?.[2]).toMatchObject({
    button_id: "final_secondary",
    location: "final_secondary",
    type: "llamada_exploratoria",
  });
  expect(document.body.innerHTML).not.toContain(PIXEL_ID);
});

test("the landing has no calculator and no diagnostic form", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(/calculadora|formulario de diagnóstico/i);
  expect(publicPriceHit(document.body.textContent ?? "")).toBeNull();
});

test("back link is hidden for one service and points at the list when another exists", () => {
  window.history.pushState({}, "", "/asesorias?lang=en");
  const { unmount } = render(
    <AdvisoryDetail advisory={advisory} lang="en" showBackLink={routeAdvisories([advisory]).showBackLink} />
  );
  expect(screen.queryByRole("link", { name: /all consulting/i })).not.toBeInTheDocument();
  unmount();
  render(
    <AdvisoryDetail
      advisory={advisory}
      lang="en"
      showBackLink={routeAdvisories([advisory, { slug: "otra-asesoria" }]).showBackLink}
    />
  );
  expect(screen.getByRole("link", { name: /all consulting/i })).toHaveAttribute("href", "/asesorias?lang=en");
});

test("person json-ld sameAs points instagram at ear.dev", () => {
  for (const lang of ["es", "en"] as const) {
    const data = personJsonLd(lang);
    expect(data.sameAs).toContain("https://www.instagram.com/ear.dev/");
    expect(JSON.stringify(data)).not.toContain("instagram.com/ear__rae");
  }
});

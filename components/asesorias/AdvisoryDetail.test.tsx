import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import AdvisoryDetail from "./AdvisoryDetail";
import { routeAdvisories } from "@/lib/advisoryRouting";
import { whatsappUrl } from "@/lib/asesorias";
import {
  CASE_ENTRIES,
  DIAGNOSTIC_FORM_URL,
  SHOW_CASES,
  SUPPORT_HOURS,
  whatsappMessage,
} from "@/lib/asesoriaLanding";
import { personJsonLd } from "@/lib/meta";
import { getAdvisory } from "@/lib/asesorias";
import { publicPriceHit } from "@/lib/publicPrice";

const advisory = getAdvisory("el-empleado-que-no-se-cansa")!;
const INSTAGRAM_POST = "https://www.instagram.com/p/Df3oZighBw8/";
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
  expect(screen.getByText(/sin necesidad de saber programar/)).toBeInTheDocument();
  expect(screen.getByText("Asesoría personalizada · Implementación guiada · 7 días de acompañamiento")).toBeInTheDocument();
  expect(
    [...document.querySelectorAll("section")].map((node) => node.id).filter(Boolean)
  ).toEqual([
    "hero",
    "problemas",
    "demos",
    "calculadora",
    "sobre-emmanuel",
    "paquetes",
    "como-funciona",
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
  expect(primary).toHaveLength(6);
  const primaryHrefs = primary.map((node) => node.getAttribute("href"));
  expect(primaryHrefs.filter((value) => value === href("hero"))).toHaveLength(2);
  expect(primaryHrefs).toContain(href("discovery"));
  expect(primaryHrefs).toContain(href("session"));
  expect(primaryHrefs).toContain(href("setup"));
  expect(primaryHrefs).toContain(href("monthly"));
  expect(whatsappMessage("es", "hero")).toBe(HERO);
  expect(whatsappMessage("es", "session")).toBe("Hola, quiero información sobre la Automation Session.");

  const discover = screen.getAllByRole("link", { name: "Descubrí qué podés automatizar" });
  expect(discover).toHaveLength(4);
  expect(discover.map((node) => node.getAttribute("href"))).toEqual([
    href("clinicas"),
    href("tiendas"),
    href("servicios"),
    href("hero"),
  ]);

  expect(screen.getByRole("link", { name: "Agendá tu sesión" })).toHaveAttribute("href", href("book"));
  expect(screen.getByRole("link", { name: "Ver qué incluye la asesoría" })).toHaveAttribute("href", "#paquetes");
  expect(screen.getByRole("link", { name: "Ver qué incluye la asesoría" }).className).not.toMatch(/\bbtn\b/);

  const call = screen.getAllByRole("link", { name: "Agendar una llamada exploratoria" });
  expect(call).toHaveLength(1);
  expect(call[0]).toHaveAttribute("href", href("exploratory"));
  expect(whatsappMessage("es", "exploratory")).toBe(EXPLORATORY);
  expect(call[0].closest("section")?.id).toBe("cta-final");
  expect(call[0].className).toMatch(/\bbtn-secondary\b/);
  expect(call[0].className).not.toMatch(/\bbtn-primary\b/);

  const inline = screen.getByRole("link", { name: "agendá una llamada de 15 minutos" });
  expect(inline).toHaveAttribute("href", href("exploratory"));
  expect(inline.closest("section")?.id).toBe("como-funciona");
  expect(inline.className).not.toMatch(/\bbtn\b/);
  expect(document.getElementById("como-funciona")).toHaveTextContent(
    "revisar tu caso y decirte si la sesión tiene sentido"
  );
  expect(document.getElementById("faq")).toHaveTextContent("Dura 15 minutos, por WhatsApp o llamada.");
});

test("demos, hours, bio projects, and the reel stay inside their rules", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  expect(screen.getAllByText("Ejemplo ilustrativo").length).toBeGreaterThan(0);
  for (const name of ["Clínica dental", "Tienda o boutique", "Negocio de servicios"]) {
    expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
  }
  expect(screen.getByText("Tenés que recordar citas, pagos, pedidos o seguimientos manualmente.")).toBeInTheDocument();
  expect(screen.getByText("Si te identificás con alguna de estas situaciones, esta asesoría es para vos.")).toBeInTheDocument();
  expect(screen.getAllByText(new RegExp(SUPPORT_HOURS.es)).length).toBeGreaterThan(0);
  expect(screen.getByText("Qué incluye y qué no incluye")).toBeInTheDocument();
  expect(screen.getByText("Cómo reservás")).toBeInTheDocument();
  expect(screen.getByText(/El diagnóstico se envía por WhatsApp/)).toBeInTheDocument();
  expect(DIAGNOSTIC_FORM_URL).toBe("");
  expect(document.body.innerHTML).not.toContain("docs.google.com");

  const about = document.getElementById("sobre-emmanuel");
  const framezz = screen.getByRole("link", { name: "Studio Framezz" });
  expect(about).toContainElement(framezz);
  expect(framezz).toHaveAttribute("href", "https://studioframezz.com");
  expect(screen.getByRole("link", { name: "Cavos" })).toHaveAttribute("href", "https://cavos.xyz/");
  expect(about?.textContent).toMatch(/Soy Emmanuel, desarrollador y emprendedor/);
  expect(about?.textContent).not.toMatch(/40k|\$25|95m|ironman|12\+ eventos/i);
  expect(document.getElementById("demos")?.textContent).not.toMatch(/framezz/i);
  expect(document.getElementById("hero")?.textContent).not.toMatch(/framezz/i);

  const photos = screen.getAllByRole("img", { name: "Emmanuel Agüero dando una charla" });
  expect(photos).toHaveLength(2);
  expect(document.getElementById("hero")).toContainElement(photos[0]);
  expect(document.getElementById("sobre-emmanuel")).toContainElement(photos[1]);
  expect(photos[0]).toHaveAttribute("width", "1200");
  expect(photos[0]).toHaveAttribute("height", "1116");
  expect(photos[1]).toHaveAttribute("width", "1200");
  expect(photos[0].className).toContain("object-[center_35%]");
  expect(decodeURIComponent(photos[0].getAttribute("src") ?? "")).toContain("emmanuel-charla.webp");
  expect(screen.getByRole("heading", { level: 2, name: "Quién está detrás" })).toBeInTheDocument();
  expect(document.getElementById("hero")?.querySelector("blockquote.instagram-media")).toBeNull();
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
  expect(screen.getAllByRole("link", { name: "I want to automate my business" })).toHaveLength(6);
  expect(screen.getByRole("link", { name: "Book an exploratory call" })).toHaveAttribute(
    "href",
    href("exploratory", "en")
  );
  expect(screen.getByRole("link", { name: "book a 15-minute call" }).closest("section")?.id).toBe(
    "como-funciona"
  );
  expect(screen.getAllByRole("link", { name: "Book an exploratory call" })).toHaveLength(1);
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
  expect(html).toContain("Agendar una llamada exploratoria");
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
  fireEvent.click(screen.getByRole("link", { name: "Agendar una llamada exploratoria" }));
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

test("the calculator stays blank until the visitor types and then uses only those inputs", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  expect(publicPriceHit(document.body.textContent ?? "")).toBeNull();
  const inputs = screen.getAllByRole("textbox");
  fireEvent.change(inputs[0], { target: { value: "2" } });
  fireEvent.change(inputs[1], { target: { value: "20" } });
  fireEvent.change(inputs[2], { target: { value: "10" } });
  fireEvent.change(inputs[3], { target: { value: "50" } });
  expect(screen.getByText("20")).toBeInTheDocument();
  expect(document.body.textContent).toMatch(/2\s?400|2\.400/);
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

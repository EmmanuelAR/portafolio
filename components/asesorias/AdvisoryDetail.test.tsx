import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import AdvisoryDetail from "./AdvisoryDetail";
import { routeAdvisories } from "@/lib/advisoryRouting";
import { getAdvisory } from "@/lib/asesorias";
import { personJsonLd } from "@/lib/meta";

const advisory = getAdvisory("el-empleado-que-no-se-cansa")!;
const WA =
  "https://wa.me/50684339541?text=Hola%2C%20vengo%20por%20El%20empleado%20que%20no%20se%20cansa";
const WA_EN =
  "https://wa.me/50684339541?text=Hi%2C%20I'm%20here%20for%20The%20employee%20who%20never%20gets%20tired";
const INSTAGRAM_POST = "https://www.instagram.com/p/Df3oZighBw8/";
const EMBED_SRC = "https://www.instagram.com/embed.js";
const REEL_POSTER = "/asesorias/reel-df3oZighBw8.jpg";
const REEL_ALT = /Miniatura del reel/;
const PIXEL_ID = "123456789012345";

type EmbedObserver = {
  callback: IntersectionObserverCallback;
};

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

function intersect(observer: EmbedObserver) {
  act(() => {
    observer.callback(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      observer as unknown as IntersectionObserver
    );
  });
}
const GROK_ES =
  "Grok Bot es un asistente con inteligencia artificial que contesta mensajes, manda recordatorios y hace tareas repetidas por vos.";
const PROMISE_ES =
  "Diagnóstico previo, una sesión de 90 minutos y 7 días de dudas por WhatsApp.";

function setNavigatorLanguage(language: string) {
  Object.defineProperty(navigator, "language", {
    configurable: true,
    get: () => language,
  });
}

function follows(before: Node, after: Node) {
  expect(before.compareDocumentPosition(after) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
}

function sectionLabels() {
  return [...document.querySelectorAll("h2.mono-label")].map((node) =>
    (node.textContent ?? "").replace(/\s+/g, " ").trim()
  );
}

beforeEach(() => {
  localStorage.clear();
  setNavigatorLanguage("en-US");
  delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
  delete window.fbq;
  delete window.instgrm;
  document.querySelectorAll(`script[src="${EMBED_SRC}"]`).forEach((node) => node.remove());
  window.history.pushState({}, "", "/asesorias/el-empleado-que-no-se-cansa");
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("spanish landing shows the short offer and three identical WhatsApp links", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  const name = screen.getByText("El empleado que no se cansa");
  const title = screen.getByRole("heading", {
    level: 1,
    name: "Estudio tu negocio y te digo qué automatizar",
  });
  const grok = screen.getAllByText(GROK_ES)[0];
  const promise = screen.getByText(PROMISE_ES);
  expect(document.querySelector("video")).toBeNull();
  const quote = document.querySelector("blockquote.instagram-media");
  expect(quote).not.toBeNull();
  expect(document.querySelectorAll("blockquote.instagram-media")).toHaveLength(1);
  expect(quote).toHaveAttribute("data-instgrm-permalink", INSTAGRAM_POST);
  expect(quote).toHaveAttribute("data-instgrm-version", "14");
  const fallback = screen.getByRole("link", { name: "@ear.dev" });
  expect(quote!.parentElement!.parentElement).toContainElement(fallback);
  expect(quote).not.toContainElement(fallback);
  expect(fallback).toHaveAttribute("href", INSTAGRAM_POST);
  expect(fallback).toHaveAttribute("target", "_blank");
  expect(fallback).toHaveAttribute("rel", "noopener noreferrer");
  expect(fallback.className).not.toMatch(/\bbtn\b/);
  const reel = screen.getByRole("link", { name: "Ver el reel en Instagram" });
  expect(quote).toContainElement(reel);
  expect(reel).toHaveAttribute("href", INSTAGRAM_POST);
  expect(reel).toHaveAttribute("target", "_blank");
  expect(reel).toHaveAttribute("rel", "noopener noreferrer");
  expect(reel.className).not.toMatch(/\bbtn\b/);
  const poster = screen.getByRole("img", { name: REEL_ALT });
  expect(reel).toContainElement(poster);
  expect(decodeURIComponent(poster.getAttribute("src") ?? "")).toContain(REEL_POSTER);
  expect(reel.querySelector("svg")).not.toBeNull();
  const slot = quote!.parentElement;
  expect(slot?.className).toContain("min-h-[calc(100cqw*16/9)]");
  expect(slot?.parentElement?.className).toContain("mx-auto");
  expect(slot?.parentElement?.className).toContain("max-w-[540px]");
  expect(document.body.innerHTML).not.toMatch(/el-empleado-que-no-se-cansa\.(mp4|jpg)|video\/mp4/);
  expect(document.querySelector(`script[src="${EMBED_SRC}"]`)).toBeNull();

  const ctas = screen.getAllByRole("link", { name: "Escribime por WhatsApp" });
  expect(ctas).toHaveLength(3);
  for (const cta of ctas) {
    expect(cta).toHaveAttribute("href", WA);
    expect(cta).toHaveAttribute("target", "_blank");
  }
  expect(new Set(ctas.map((cta) => cta.getAttribute("href"))).size).toBe(1);

  const industries = screen.getByRole("heading", { name: "Ejemplos por industria" });
  const steps = screen.getByRole("heading", { name: "Cómo funciona" });
  const bio = screen.getByRole("heading", { name: "Quién soy" });
  const faq = screen.getByRole("heading", { name: "Preguntas frecuentes" });
  const disclaimer = screen.getByText(
    "Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa."
  );

  expect(promise).toHaveClass("text-lead", "text-ink/80");
  expect(grok).toHaveClass("text-lg", "sm:text-2xl", "text-ink/80");
  expect(grok).not.toHaveClass("text-lead");
  expect(grok.className).not.toMatch(/text-ink\/4|text-sm|text-xs/);
  expect(promise.textContent).not.toMatch(/seguimiento mensual/);

  follows(name, title);
  follows(title, promise);
  follows(promise, grok);
  follows(grok, ctas[0]);
  follows(ctas[0], industries);
  follows(industries, steps);
  follows(steps, quote!);
  follows(quote!, ctas[1]);
  follows(ctas[1], bio);
  follows(bio, faq);
  follows(faq, ctas[2]);
  follows(ctas[2], disclaimer);

  expect(sectionLabels()).toEqual([
    "00—Ejemplos por industria",
    "01—Cómo funciona",
    "02—Quién soy",
    "03—Preguntas frecuentes",
  ]);

  expect(screen.queryByText("Ejemplos de tareas")).not.toBeInTheDocument();
  expect(screen.queryByText("De qué trata")).not.toBeInTheDocument();
  expect(screen.queryByText("El problema")).not.toBeInTheDocument();
  expect(screen.queryByText("Detalle")).not.toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(/pain points/i);
  expect(document.body.textContent).not.toMatch(/por vida/);
  expect(document.body.textContent).not.toMatch(/\$\s?\d|USD|\b₡|colones/i);
  expect(screen.queryByText("Asesoría de automatización para emprendedores")).not.toBeInTheDocument();

  const stepSection = steps.closest("section");
  expect(stepSection).toHaveTextContent("1");
  expect(stepSection).toHaveTextContent("Diagnóstico previo de lo que te quita tiempo.");
  expect(stepSection).toHaveTextContent(
    "Una sesión de unos 90 minutos donde te enseño y salís con tus primeras tareas funcionando."
  );
  expect(stepSection).toHaveTextContent("7 días de dudas por WhatsApp.");
  expect(screen.getByText("Ejemplos ilustrativos, no son clientes reales")).toBeInTheDocument();
  for (const industry of ["Mueblería", "Clínica dental", "Boutique", "Veterinaria"]) {
    expect(screen.getByRole("heading", { level: 3, name: industry })).toBeInTheDocument();
  }
  expect(
    [...document.querySelectorAll("a.btn")].map((node) => node.textContent)
  ).toEqual(["Escribime por WhatsApp", "Escribime por WhatsApp", "Escribime por WhatsApp"]);
  expect(
    screen.getByText(
      "Soy Emmanuel Agüero, ingeniero de software y fundador en Costa Rica. Uso bots para automatizar mi propio negocio."
    )
  ).toBeInTheDocument();
  const photo = screen
    .getAllByRole("img", { name: "Emmanuel Agüero Rojas" })
    .find((img) => (img.getAttribute("src") ?? "").includes("emmanuel-asesoria"));
  expect(photo).toBeTruthy();
  expect(photo).toHaveClass("object-cover");
  expect(photo).toHaveClass("object-top");
  expect(document.body.textContent).toContain("No. Te lo enseño en la sesión.");
  expect(document.body.textContent).toContain(
    "Tu computadora y una cuenta de Grok Bot. Si no la tenés, te ayudo a crearla antes de la sesión."
  );
  expect(screen.getByText("¿La suscripción de Grok Bot está incluida?")).toBeInTheDocument();
  expect(document.body.textContent).toContain("No, se paga aparte, directo a la herramienta.");
  expect(screen.getByText("¿Cuánto cuesta?")).toBeInTheDocument();
  expect(document.body.textContent).toContain("Escribime por WhatsApp y te paso el detalle.");
  expect(screen.getByText("¿Qué es Grok Bot?")).toBeInTheDocument();
  expect(screen.getAllByText(GROK_ES)).toHaveLength(2);
  expect(screen.getByText("¿Y si no me sale después?")).toBeInTheDocument();
  expect(document.body.textContent).toContain(
    "Tenés 7 días después de la sesión para escribirme cualquier duda por WhatsApp. Si querés seguir, hay seguimiento mensual aparte."
  );
  expect(screen.getByText("¿Y después de los 7 días?")).toBeInTheDocument();
  expect(document.body.textContent).toContain(
    "Si querés seguir, hay seguimiento mensual aparte. Escribime y te paso el detalle."
  );
  expect(document.querySelectorAll("details")).toHaveLength(7);
  expect(screen.getByText(/no está incluida en la sesión/)).toBeInTheDocument();
  expect(screen.queryByText(/esta propuesta/)).not.toBeInTheDocument();
  expect(document.querySelectorAll("a.btn")).toHaveLength(3);
  expect(screen.queryByRole("link", { name: /book|agendar|email|correo/i })).not.toBeInTheDocument();
});

test("the WhatsApp buttons and the disclaimer are in the server HTML", () => {
  const html = renderToStaticMarkup(<AdvisoryDetail advisory={advisory} lang="es" />);
  const hrefs = html.match(/href="https:\/\/wa\.me\/50684339541\?text=[^"]+"/g) ?? [];
  expect(hrefs).toHaveLength(3);
  expect(new Set(hrefs).size).toBe(1);
  expect(hrefs[0]).toBe(`href="${WA}"`);
  expect(html).toContain("Escribime por WhatsApp");
  expect(html).toContain(
    "Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa."
  );
  expect(html).toContain(GROK_ES);
  expect(html).toContain(PROMISE_ES);
  expect(html).toContain(INSTAGRAM_POST);
  expect(html).toContain("Ver el reel en Instagram");
  expect(html).toContain("Vos no tenés un negocio");
  expect(html).not.toContain("Ejemplos de tareas");
  expect(html).not.toMatch(/pain points/i);
  expect(html).not.toMatch(/por vida/);
  expect(html).not.toMatch(/\$\s?\d|USD|\b₡|colones/i);
});

test("a discreet Material link follows the disclaimer and points at /material", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  const material = screen.getByRole("link", { name: "Material" });
  expect(material).toHaveAttribute("href", "/material");
  expect(material).toHaveAttribute("rel", "nofollow");
  expect(material.className).not.toMatch(/\bbtn\b/);
  expect(material.closest("header")).toBeNull();

  const disclaimer = screen.getByText(
    "No se procesan datos sensibles ni información financiera confidencial durante la sesión. El criterio contable o legal corresponde a un profesional."
  );
  const cta = screen.getAllByRole("link", { name: "Escribime por WhatsApp" }).at(-1)!;
  follows(cta, disclaimer);
  follows(disclaimer, material);
  expect(screen.getAllByRole("link", { name: "Escribime por WhatsApp" })).toHaveLength(3);
  expect(document.querySelectorAll("a.btn")).toHaveLength(3);
});

test("english keeps the same WhatsApp link and the translated landing", () => {
  window.history.pushState({}, "", "/asesorias/el-empleado-que-no-se-cansa?lang=en");
  render(<AdvisoryDetail advisory={advisory} lang="en" />);

  expect(screen.getByText("The employee who never gets tired")).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "I study your business and tell you what to automate"
  );
  expect(
    screen.getByText(
      "A diagnosis beforehand, a 90-minute session, and 7 days of questions on WhatsApp."
    )
  ).toBeInTheDocument();
  expect(
    screen.getAllByText(
      "Grok Bot is an AI assistant that answers messages, sends reminders, and does repetitive tasks for you."
    )
  ).toHaveLength(2);
  const ctas = screen.getAllByRole("link", { name: "Message me on WhatsApp" });
  expect(ctas).toHaveLength(3);
  for (const cta of ctas) {
    expect(cta).toHaveAttribute("href", WA_EN);
  }
  expect(new Set(ctas.map((cta) => cta.getAttribute("href"))).size).toBe(1);
  expect(screen.queryByRole("link", { name: /all consulting/i })).not.toBeInTheDocument();
  expect(screen.queryByText(/advisories/i)).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Escribime por WhatsApp" })).not.toBeInTheDocument();
  expect(screen.queryByText("Asesoría de automatización para emprendedores")).not.toBeInTheDocument();
  expect(screen.queryByText("Example tasks")).not.toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(/pain points|lifetime|por vida/i);
  expect(sectionLabels()).toEqual([
    "00—Examples by industry",
    "01—How it works",
    "02—Who I am",
    "03—Common questions",
  ]);
  const stepSection = screen.getByRole("heading", { name: "How it works" }).closest("section");
  expect(stepSection).toHaveTextContent("A prior diagnosis of what takes your time.");
  expect(stepSection).toHaveTextContent(
    "A session of about 90 minutes where I teach you and you leave with your first tasks running."
  );
  expect(stepSection).toHaveTextContent("7 days of questions on WhatsApp.");
  expect(screen.getByText("Illustrative examples, not real clients")).toBeInTheDocument();
  for (const industry of ["Furniture store", "Dental clinic", "Boutique", "Veterinary clinic"]) {
    expect(screen.getByRole("heading", { level: 3, name: industry })).toBeInTheDocument();
  }
  expect(document.body.textContent).not.toMatch(/\$\s?\d|USD|\b₡/);
  expect(
    [...document.querySelectorAll("a.btn")].map((node) => node.textContent)
  ).toEqual(["Message me on WhatsApp", "Message me on WhatsApp", "Message me on WhatsApp"]);
  expect(screen.getByText("Who I am")).toBeInTheDocument();
  expect(
    screen.getByText(
      "I'm Emmanuel Agüero, a software engineer and founder in Costa Rica. I use bots to automate my own business."
    )
  ).toBeInTheDocument();
  expect(screen.getByText("Do I need to know about technology?")).toBeInTheDocument();
  expect(document.body.textContent).toContain("No. I teach you in the session.");
  expect(document.body.textContent).toContain(
    "Your computer and a Grok Bot account. If you don't have one, I'll help you set it up before the session."
  );
  expect(screen.getByText("Is the Grok Bot subscription included?")).toBeInTheDocument();
  expect(document.body.textContent).toContain("No, it's paid separately, directly to the tool.");
  expect(screen.getByText("How much does it cost?")).toBeInTheDocument();
  expect(document.body.textContent).toContain("Message me on WhatsApp and I'll send you the details.");
  expect(screen.getByText("What if I get stuck afterward?")).toBeInTheDocument();
  expect(screen.getByText(/not included in the session/)).toBeInTheDocument();
  expect(document.querySelector("video")).toBeNull();
  const quote = document.querySelector("blockquote.instagram-media");
  expect(quote).toHaveAttribute("data-instgrm-permalink", INSTAGRAM_POST);
  const profile = screen.getByRole("link", { name: "@ear.dev" });
  expect(quote!.parentElement!.parentElement).toContainElement(profile);
  expect(profile).toHaveAttribute("href", INSTAGRAM_POST);
  const reel = screen.getByRole("link", { name: "Watch the reel on Instagram" });
  expect(quote).toContainElement(reel);
  expect(reel).toHaveAttribute("href", INSTAGRAM_POST);
  expect(reel).toHaveAttribute("target", "_blank");
  expect(reel).toHaveAttribute("rel", "noopener noreferrer");
  expect(reel.className).not.toMatch(/\bbtn\b/);
  expect(decodeURIComponent(screen.getByRole("img", { name: REEL_ALT }).getAttribute("src") ?? "")).toContain(
    REEL_POSTER
  );
  const englishPromise = screen.getByText(
    "A diagnosis beforehand, a 90-minute session, and 7 days of questions on WhatsApp."
  );
  const englishGrok = screen.getAllByText(
    "Grok Bot is an AI assistant that answers messages, sends reminders, and does repetitive tasks for you."
  )[0];
  expect(englishPromise).toHaveClass("text-lead", "text-ink/80");
  expect(englishGrok).toHaveClass("text-lg", "sm:text-2xl", "text-ink/80");
  expect(englishGrok).not.toHaveClass("text-lead");
  expect(englishPromise.textContent).not.toMatch(/monthly follow-up/);
  expect(screen.getByText("What about after the 7 days?")).toBeInTheDocument();
  follows(englishPromise, englishGrok);
  const englishCtas = screen.getAllByRole("link", { name: "Message me on WhatsApp" });
  const how = screen.getByRole("heading", { name: "How it works" });
  follows(how, quote!);
  follows(quote!, englishCtas[1]);
  expect(document.querySelector(`script[src="${EMBED_SRC}"]`)).toBeNull();
});

test("instagram embed.js loads once when the reel scrolls into view and then processes", () => {
  const observers = installIntersectionObserver();
  const process = vi.fn();
  window.instgrm = { Embeds: { process } };

  const first = render(<AdvisoryDetail advisory={advisory} lang="es" />);
  expect(document.querySelector(`script[src="${EMBED_SRC}"]`)).toBeNull();
  expect(observers).toHaveLength(1);

  act(() => {
    observers[0].callback(
      [{ isIntersecting: false } as IntersectionObserverEntry],
      observers[0] as unknown as IntersectionObserver
    );
  });
  expect(document.querySelector(`script[src="${EMBED_SRC}"]`)).toBeNull();

  intersect(observers[0]);
  const script = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`);
  expect(script).not.toBeNull();
  expect(script?.async).toBe(true);
  expect(process).not.toHaveBeenCalled();

  act(() => {
    script!.dispatchEvent(new Event("load"));
  });
  expect(process).toHaveBeenCalledTimes(1);
  first.unmount();

  const observersBefore = observers.length;
  render(<AdvisoryDetail advisory={advisory} lang="en" />);
  expect(observers.length).toBeGreaterThan(observersBefore);
  intersect(observers[observers.length - 1]);
  expect(document.querySelectorAll(`script[src="${EMBED_SRC}"]`)).toHaveLength(1);
  expect(process).toHaveBeenCalledTimes(2);
  expect(document.documentElement.innerHTML).not.toContain("connect.facebook.net");
  expect(document.body.innerHTML).not.toContain(PIXEL_ID);
});

test("reel poster stays in the blockquote after embed.js processes", () => {
  const observers = installIntersectionObserver();
  window.instgrm = { Embeds: { process: vi.fn() } };
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  intersect(observers[0]);
  const script = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`);
  act(() => {
    script!.dispatchEvent(new Event("load"));
  });

  const quote = document.querySelector("blockquote.instagram-media");
  const reel = screen.getByRole("link", { name: "Ver el reel en Instagram" });
  expect(quote).toContainElement(reel);
  expect(screen.getByRole("img", { name: REEL_ALT })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "@ear.dev" })).toBeInTheDocument();
  expect(document.querySelectorAll("a.btn")).toHaveLength(3);
});

test("person json-ld sameAs points instagram at ear.dev", () => {
  for (const lang of ["es", "en"] as const) {
    const data = personJsonLd(lang);
    expect(data.sameAs).toContain("https://www.instagram.com/ear.dev/");
    expect(data.sameAs.join(" ")).not.toContain("ear__rae");
    expect(JSON.stringify(data)).not.toContain("instagram.com/ear__rae");
  }
});

test("back link is hidden for one service and points at the list when another exists", () => {
  window.history.pushState({}, "", "/asesorias?lang=en");
  const { unmount } = render(
    <AdvisoryDetail
      advisory={advisory}
      lang="en"
      showBackLink={routeAdvisories([advisory]).showBackLink}
    />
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
  expect(screen.getByRole("link", { name: /all consulting/i })).toHaveAttribute(
    "href",
    "/asesorias?lang=en"
  );
});

test("WhatsApp clicks send Contact when the pixel id is set and do not cancel the link", () => {
  process.env.NEXT_PUBLIC_META_PIXEL_ID = PIXEL_ID;
  const fbq = vi.fn();
  window.fbq = fbq;
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  expect(fbq).toHaveBeenCalledWith("track", "ViewContent");

  const ctas = screen.getAllByRole("link", { name: "Escribime por WhatsApp" });
  expect(ctas).toHaveLength(3);
  for (const cta of ctas) {
    expect(cta).toHaveAttribute("href", WA);
    expect(fireEvent.click(cta)).toBe(true);
  }

  const contacts = fbq.mock.calls.filter((call) => call[0] === "track" && call[1] === "Contact");
  expect(contacts).toHaveLength(3);
});

test("pixel events are a no-op on the landing when NEXT_PUBLIC_META_PIXEL_ID is unset", () => {
  const fbq = vi.fn();
  window.fbq = fbq;
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  for (const cta of screen.getAllByRole("link", { name: "Escribime por WhatsApp" })) {
    expect(cta).toHaveAttribute("href", WA);
    expect(fireEvent.click(cta)).toBe(true);
  }

  expect(fbq).not.toHaveBeenCalled();
  expect(document.documentElement.innerHTML).not.toContain("connect.facebook.net");
});

test("landing headings are one h1, section labels as h2, and faq questions as h3", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Estudio tu negocio y te digo qué automatizar"
  );
  expect(screen.getByText("El empleado que no se cansa")).toBeInTheDocument();

  for (const label of [
    "Ejemplos por industria",
    "Cómo funciona",
    "Quién soy",
    "Preguntas frecuentes",
  ]) {
    const heading = screen.getByRole("heading", { level: 2, name: label });
    expect(heading.tagName).toBe("H2");
    expect(heading).toHaveClass("mono-label");
  }
  expect(screen.queryByRole("heading", { name: "Ejemplos de tareas" })).not.toBeInTheDocument();

  const questions = [
    "¿Necesito saber de tecnología?",
    "¿Qué necesito tener?",
    "¿La suscripción de Grok Bot está incluida?",
    "¿Cuánto cuesta?",
    "¿Qué es Grok Bot?",
    "¿Y si no me sale después?",
    "¿Y después de los 7 días?",
  ];
  const h3s = screen.getAllByRole("heading", { level: 3 });
  expect(h3s.map((node) => node.textContent)).toEqual([
    "Mueblería",
    "Clínica dental",
    "Boutique",
    "Veterinaria",
    ...questions,
  ]);
  for (const heading of h3s.slice(4)) {
    expect(heading.closest("summary")).not.toBeNull();
    expect(heading.closest("details")).not.toBeNull();
  }
  expect(document.querySelectorAll("details")).toHaveLength(7);
});

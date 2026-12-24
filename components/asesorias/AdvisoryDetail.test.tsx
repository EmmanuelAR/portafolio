import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import AdvisoryDetail from "./AdvisoryDetail";
import { routeAdvisories } from "@/lib/advisoryRouting";
import { whatsappUrl } from "@/lib/asesorias";
import {
  CASE_ENTRIES,
  HERO_VIDEO_URL,
  INSTAGRAM_WHATSAPP,
  SHOW_CASES,
  SUPPORT_HOURS,
  whatsappMessage,
} from "@/lib/asesoriaLanding";
import { personJsonLd } from "@/lib/meta";
import { getAdvisory } from "@/lib/asesorias";
import { publicPriceHit } from "@/lib/publicPrice";
import { visitorWhatsapp } from "@/lib/marks";

const advisory = getAdvisory("el-empleado-que-no-se-cansa")!;
const INSTAGRAM_POST = HERO_VIDEO_URL;
const EMBED_SRC = "https://www.instagram.com/embed.js";
const REEL_TITLE = "Video de Emmanuel Agüero sobre automatización para negocios";
const PIXEL_ID = "123456789012345";
const HERO = "Hola Emmanuel, quiero automatizar una tarea de mi negocio. ¿Me ayudás a ver por dónde empezar?";
const EXPLORATORY = "Hola Emmanuel, quiero agendar la llamada exploratoria de 15 minutos.";

function href(key: Parameters<typeof whatsappMessage>[1], lang: "es" | "en" = "es") {
  return whatsappUrl(whatsappMessage(lang, key));
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
  delete process.env.NEXT_PUBLIC_ASESORIA_AB;
  delete process.env.NEXT_PUBLIC_GA4_ID;
  delete window.fbq;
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
  expect(
    [...document.querySelectorAll("main section")].map((node) => {
      const tone = node.className.includes("band-ink")
        ? "ink"
        : node.className.includes("band-mist")
          ? "mist"
          : "paper";
      return `${node.id}:${tone}`;
    })
  ).toEqual([
    "hero:paper",
    "problemas:mist",
    "demos:paper",
    "sobre-emmanuel:mist",
    "paquetes:mist",
    "sesion:paper",
    "como-empezar:paper",
    "grok:mist",
    "faq:paper",
    "cta-final:ink",
  ]);
  expect(SHOW_CASES).toBe(false);
  expect(CASE_ENTRIES.map((entry) => entry.key)).toEqual(["wilson-barbershop", "cerebox"]);
  expect(CASE_ENTRIES.every((entry) => entry.quote === "" && entry.metric === "" && entry.body === "")).toBe(true);
  expect(screen.queryByText("Resultados que van más allá de la tecnología.")).not.toBeInTheDocument();
  expect(screen.queryByText(/wilson-barbershop|cerebox/i)).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Escribime por WhatsApp" })).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /llamada exploratoria de 15/i })).not.toBeInTheDocument();
});

test("the mobile hero puts the copy before the reel and desktop keeps two columns", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  const hero = document.getElementById("hero");
  expect(hero?.querySelector(".mono-label")?.className).toContain("order-1");
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.className).toContain("order-2");
  const subtitle = screen.getByText(/Sin que tengás que programar/).parentElement;
  expect(subtitle?.className).toContain("order-3");
  expect(subtitle?.className).toContain("lg:mt-6");
  const primary = screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" })[0];
  expect(primary.parentElement?.className).toContain("order-4");
  const included = screen.getByRole("link", { name: "Ver qué incluye la asesoría" });
  expect(included.parentElement?.className).toContain("order-5");
  expect(included.parentElement?.className).toContain("lg:mt-3");
  const reel = hero?.querySelector("blockquote.instagram-media");
  expect(reel?.parentElement?.parentElement?.className).toContain("order-6");
  expect(reel?.parentElement?.parentElement?.className).toContain("lg:order-none");
  expect(reel?.parentElement?.parentElement?.className).toContain("lg:mt-0");
  expect(document.querySelector("main .h-24")).toBeNull();
});

test("the desktop hero gives the copy about 60% and centers it on the reel", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  const grid = document.querySelector("#hero .grid");
  expect(grid?.className).toContain("items-start");
  expect(grid?.className).toContain("lg:items-center");
  expect(grid?.className).toContain("lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]");
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.className).toContain("max-w-[16ch]");
  expect(heading.className).toContain("lg:max-w-none");
  expect(heading.parentElement?.className).toContain("contents");
  expect(heading.parentElement?.className).toContain("lg:flex");
});

test("whatsapp buttons use the contextual prefilled messages", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  const primary = screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" });
  expect(primary).toHaveLength(4);
  expect(primary.map((node) => node.getAttribute("href"))).toEqual([
    href("hero"),
    href("sessionPackage"),
    href("session"),
    href("exploratory"),
  ]);
  expect(primary.map((node) => node.closest("section")?.id)).toEqual(["hero", "paquetes", "sesion", "cta-final"]);
  for (const node of primary) expect(node.className).toMatch(/\bbtn-cta\b/);
  expect(screen.getByRole("link", { name: "Quiero un diagnóstico" })).toHaveAttribute("href", href("discovery"));
  expect(screen.getByRole("link", { name: /Empezá por Discovery/ })).toHaveAttribute("href", href("discovery"));
  expect(screen.getByRole("link", { name: "Quiero implementarlo completo" })).toHaveAttribute("href", href("setup"));
  expect(screen.getByRole("link", { name: "Quiero acompañamiento" })).toHaveAttribute("href", href("monthly"));
  expect(document.getElementById("paquetes")).toHaveTextContent("Qué incluye");
  expect(document.getElementById("paquetes")).toHaveTextContent("90 minutos · 7 días de soporte");
  expect(whatsappMessage("es", "hero")).toBe(HERO);
  expect(whatsappMessage("es", "session")).toBe("Hola, quiero información sobre la Business Automation Session.");

  const discover = screen.getByRole("link", { name: "Descubrí qué podés automatizar" });
  expect(discover).toHaveAttribute("href", href("hero"));
  expect(discover.closest("section")?.id).toBe("demos");
  expect(discover.className).toMatch(/\bbtn-cta\b/);
  const clinic = screen.getByRole("tab", { name: /Clínica dental/ });
  expect(clinic).toHaveAttribute("aria-selected", "true");
  expect(clinic.className).toContain("min-h-11");
  expect(screen.queryByRole("link", { name: "Clínica dental" })).not.toBeInTheDocument();
  const included = screen.getByRole("link", { name: "Ver qué incluye la asesoría" });
  expect(included).toHaveAttribute("href", "#sesion");
  expect(included.className).toMatch(/\bbtn\b/);
  expect(included.className).not.toMatch(/underline/);

  const call = screen.getByRole("link", { name: "Agendar llamada exploratoria · 15 min" });
  expect(call).toHaveAttribute("href", href("exploratory"));
  expect(call.className).toMatch(/\bbtn-cta\b/);
  expect(call.className).not.toMatch(/\bbtn-primary\b/);
  expect(call.closest("section")?.id).toBe("como-empezar");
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
  const embed = document.querySelector("#hero blockquote.instagram-media");
  expect(embed).toHaveAttribute("data-instgrm-permalink", INSTAGRAM_POST);
  expect(embed).toHaveAttribute("title", REEL_TITLE);
  expect(document.querySelector("iframe")).toBeNull();
  expect(document.querySelector("#hero img")).toBeNull();
  expect(document.body.innerHTML).not.toContain("docs.google.com");

  const about = document.getElementById("sobre-emmanuel");
  const framezz = screen.getByRole("link", { name: "Studio Framezz" });
  expect(about).toContainElement(framezz);
  expect(framezz).toHaveAttribute("href", "https://studioframezz.com");
  expect(framezz.className).toContain("min-h-11");
  const cavos = screen.getByRole("link", { name: "Cavos" });
  expect(cavos).toHaveAttribute("href", "https://cavos.xyz/");
  expect(cavos.className).toContain("min-h-11");
  expect(about?.textContent).toMatch(/Soy Emmanuel Agüero, ingeniero en Sistemas/);
  expect(about?.textContent).toMatch(/Snap Finance/);
  expect(about?.textContent).not.toMatch(/Lumos|Go Stark Me/);
  expect(about?.textContent).not.toMatch(/40k|\$25|95m|ironman|12\+ eventos/i);
  expect(document.getElementById("demos")?.textContent).not.toMatch(/framezz/i);
  expect(document.getElementById("hero")?.textContent).not.toMatch(/framezz/i);

  const photos = screen.getAllByRole("img", { name: "Emmanuel Agüero trabajando con una laptop" });
  expect(photos).toHaveLength(1);
  expect(document.getElementById("hero")).not.toContainElement(photos[0]);
  expect(document.getElementById("sobre-emmanuel")).toContainElement(photos[0]);
  expect(photos[0]).toHaveAttribute("width", "908");
  expect(photos[0]).toHaveAttribute("height", "1364");
  expect(photos[0].className).toContain("object-[center_28%]");
  expect(decodeURIComponent(photos[0].getAttribute("src") ?? "")).toContain("emmanuel.jpg");
  expect(screen.getByText("Costa Rica · Ingeniero en Sistemas (UNA)")).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Quién está detrás" })).toBeInTheDocument();
  expect(document.querySelector("video")).toBeNull();

  const reel = embed?.querySelector("a");
  expect(reel).toHaveAttribute("href", INSTAGRAM_POST);
  expect(reel).toHaveTextContent("Ver el reel en Instagram");
  expect(reel?.getAttribute("class") ?? "").not.toContain("inset-0");
  expect(screen.queryByRole("img", { name: /Miniatura del reel/ })).not.toBeInTheDocument();
  expect(screen.getByText("Lo dejamos listo para que trabaje por vos.")).toBeInTheDocument();
  expect(screen.getByText("Responde mensajes por vos a cualquier hora.")).toBeInTheDocument();
  expect(screen.getByText("Manda recordatorios.")).toBeInTheDocument();
  expect(screen.getByText("Hace las tareas repetidas.")).toBeInTheDocument();
  expect(
    screen.getByText("Contenido independiente, sin afiliación ni respaldo de Grok Bot.")
  ).toBeInTheDocument();
  expect(screen.queryByText(/computadora propia en la nube/)).not.toBeInTheDocument();

  const disclaimer = screen.getByText(
    "Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa."
  );
  expect(disclaimer.closest("ul")?.className).toContain("text-quiet");
  expect(disclaimer.closest(".band-ink")).not.toBeNull();
  expect(document.body.innerHTML).not.toMatch(/text-ink\/45/);
  expect(screen.getByRole("link", { name: "Material" }).className).toContain("min-h-11");

  expect(disclaimer).toBeInTheDocument();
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
  expect(screen.getAllByRole("link", { name: "I want to automate my business" })).toHaveLength(4);
  const call = screen.getByRole("link", { name: "Book an exploratory call · 15 min" });
  expect(call).toHaveAttribute("href", href("exploratory", "en"));
  expect(call.closest("section")?.id).toBe("como-empezar");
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
  expect(html).toContain("instagram-media");
  expect(html).toContain(`data-instgrm-permalink="${INSTAGRAM_POST}"`);
  expect(html).not.toContain("reel-df3oZighBw8.jpg");
  expect(html).not.toContain("<iframe");
  expect(publicPriceHit(html)).toBeNull();
});

test("the reel embed is in the first render and does not wait for a click", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  const embed = document.querySelector("#hero blockquote.instagram-media");
  expect(embed).toHaveAttribute("data-instgrm-permalink", INSTAGRAM_POST);
  expect(embed).toHaveAttribute("title", REEL_TITLE);
  expect(embed?.parentElement?.className).toContain("max-w-[400px]");
  expect(embed?.parentElement?.className).toContain("min-h-[630px]");
  expect(embed?.parentElement?.className).toContain("sm:min-h-[710px]");
  expect(document.querySelector("iframe")).toBeNull();
  expect(document.querySelector("#hero img")).toBeNull();
  expect(screen.queryByRole("link", { name: "Ver el reel en Instagram" })).toBeInTheDocument();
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
  fireEvent.click(screen.getByRole("link", { name: "Agendar llamada exploratoria · 15 min" }));
  const contacts = fbq.mock.calls.filter((call) => call[0] === "track" && call[1] === "Contact");
  expect(contacts.length).toBeGreaterThan(0);
  expect(contacts.at(-1)?.[2]).toMatchObject({ content_name: "start_exploratory" });
  const custom = fbq.mock.calls.filter((call) => call[0] === "trackCustom" && call[1] === "cta_click");
  expect(custom.at(-1)?.[2]).toMatchObject({
    button_id: "start_exploratory",
    location: "como_empezar",
    type: "llamada_exploratoria",
  });
  expect(document.body.innerHTML).not.toContain(PIXEL_ID);
});

test("an instagram visit rewrites general whatsapp ctas and keeps each package message", () => {
  window.history.pushState(
    {},
    "",
    "/asesorias?utm_source=instagram&utm_medium=social&utm_campaign=reel&utm_content=bio"
  );
  process.env.NEXT_PUBLIC_META_PIXEL_ID = PIXEL_ID;
  const fbq = vi.fn();
  window.fbq = fbq;
  render(<AdvisoryDetail advisory={advisory} lang="es" />);

  const instagram = whatsappUrl(INSTAGRAM_WHATSAPP.es);
  const primary = screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" });
  expect(primary.map((node) => node.getAttribute("href"))).toEqual([
    instagram,
    href("sessionPackage"),
    instagram,
    instagram,
  ]);
  expect(screen.getByRole("link", { name: "Quiero un diagnóstico" })).toHaveAttribute("href", href("discovery"));
  expect(screen.getByRole("link", { name: "Quiero implementarlo completo" })).toHaveAttribute("href", href("setup"));
  expect(screen.getByRole("link", { name: "Quiero acompañamiento" })).toHaveAttribute("href", href("monthly"));
  expect(screen.getByRole("link", { name: "Descubrí qué podés automatizar" })).toHaveAttribute("href", instagram);
  expect(screen.getByRole("link", { name: "Agendar llamada exploratoria · 15 min" })).toHaveAttribute(
    "href",
    instagram
  );

  fireEvent.click(primary[0]);
  const custom = fbq.mock.calls.filter((call) => call[0] === "trackCustom" && call[1] === "cta_click");
  expect(custom.at(-1)?.[2]).toMatchObject({
    utm_source: "instagram",
    utm_medium: "social",
    utm_campaign: "reel",
    utm_content: "bio",
    button_id: "hero_primary",
  });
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

test("marking a problem fills the hero message and shows the sticky bar", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  expect(screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" })).toHaveLength(4);

  fireEvent.click(screen.getByRole("button", { name: "Respondés lo mismo por WhatsApp todos los días." }));

  const filled = whatsappUrl(
    visitorWhatsapp({
      lang: "es",
      key: "hero",
      marks: [
        {
          id: "problem-0",
          label: "respondo lo mismo por WhatsApp todos los días",
          group: "problem",
        },
      ],
    })
  );
  const links = screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" });
  expect(links).toHaveLength(5);
  expect(links[0]).toHaveAttribute("href", filled);
  expect(links[1]).toHaveAttribute("href", href("sessionPackage"));
  expect(links[4]).toHaveAttribute("href", filled);
  expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
});

test("the demos preview on their own, and only a click tells whatsapp what the business is", async () => {
  // The shared stub reports reduced motion, which turns autoplay off.
  const still = window.matchMedia;
  vi.stubGlobal("matchMedia", (query: string) => ({ ...still(query), matches: false }));
  vi.useFakeTimers();
  try {
    render(<AdvisoryDetail advisory={advisory} lang="es" />);
    const primary = () => screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" });
    for (let i = 0; i < 400 && !screen.queryByText("2 / 3"); i += 1) {
      await act(async () => {
        await vi.advanceTimersByTimeAsync(100);
      });
    }
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    expect(primary()).toHaveLength(4);
    expect(primary()[0]).toHaveAttribute("href", href("hero"));

    fireEvent.click(screen.getByRole("tab", { name: /Tienda o boutique/ }));
    fireEvent.click(screen.getByRole("tab", { name: /Tienda o boutique/ }));
    expect(decodeURIComponent(primary()[0].getAttribute("href") ?? "")).toContain("Tengo una tienda.");
  } finally {
    vi.useRealTimers();
  }
});

test("faq answers open and close from the question button", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  const button = screen.getByRole("button", { name: "¿Cuánto cuesta?" });
  expect(button).toHaveAttribute("aria-expanded", "false");
  const panel = button.closest(".faq-item")?.querySelector(".faq-panel");
  expect(panel).toBeTruthy();
  expect(panel).not.toHaveAttribute("data-open");
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "true");
  expect(panel).toHaveAttribute("data-open");
  expect(panel).toHaveTextContent(
    "Escribinos por WhatsApp y te pasamos el detalle según tu negocio."
  );
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(
    screen.getByRole("link", { name: "¿Tenés otra pregunta? Escribinos por WhatsApp →" })
  ).toBeInTheDocument();
});

test("demo cards fill the mobile row, snap, and stay in sync with the chat", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  const tablist = screen.getByRole("tablist", { name: "Ejemplos" });
  expect(tablist.className).toContain("snap-x");
  expect(tablist.className).toContain("snap-mandatory");
  const clinic = screen.getByRole("tab", { name: /Clínica dental/ });
  expect(clinic.className).toContain("basis-full");
  expect(clinic.className).toContain("snap-start");
  expect(clinic.className).not.toContain("min-w-[17rem]");
  expect(screen.getByText("1 / 3")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("tab", { name: /Tienda o boutique/ }));
  expect(screen.getByText("2 / 3")).toBeInTheDocument();
  expect(screen.getByText("Hola, ¿la talla M en negro está disponible?")).toBeInTheDocument();
  fireEvent.keyDown(screen.getByRole("tab", { name: /Tienda o boutique/ }), { key: "ArrowRight" });
  expect(screen.getByRole("tab", { name: /Negocio de servicios/ })).toHaveAttribute("aria-selected", "true");
  expect(screen.getByText("3 / 3")).toBeInTheDocument();
});

test("Business Setup is a 44px touch target in both languages", () => {
  const { unmount } = render(<AdvisoryDetail advisory={advisory} lang="es" />);
  const es = screen.getByRole("link", { name: "Business Setup" });
  expect(es).toHaveAttribute("href", "#pkg-setup");
  expect(es.className).toContain("min-h-11");
  unmount();
  render(<AdvisoryDetail advisory={advisory} lang="en" />);
  const en = screen.getByRole("link", { name: "Business Setup" });
  expect(en).toHaveAttribute("href", "#pkg-setup");
  expect(en.className).toContain("min-h-11");
});

test("the chat example keeps the full transcript and can switch niche", () => {
  render(<AdvisoryDetail advisory={advisory} lang="es" />);
  expect(screen.getByText("Hola, ¿hay espacio para una cita hoy?")).toBeInTheDocument();
  expect(screen.getByText("Listo. Quedó la cita a las 3:00 p. m. y te mando el recordatorio.")).toBeInTheDocument();
  const replay = screen.getByRole("button", { name: "Ver de nuevo" });
  fireEvent.click(replay);
  expect(screen.getByText("Hola, ¿hay espacio para una cita hoy?")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("tab", { name: /Tienda o boutique/ }));
  expect(screen.getByText("Hola, ¿la talla M en negro está disponible?")).toBeInTheDocument();
  expect(screen.queryByText("Hola, ¿hay espacio para una cita hoy?")).not.toBeInTheDocument();
});

test("person json-ld sameAs points instagram at ear.dev", () => {
  for (const lang of ["es", "en"] as const) {
    const data = personJsonLd(lang);
    expect(data.sameAs).toContain("https://www.instagram.com/ear.dev/");
    expect(JSON.stringify(data)).not.toContain("instagram.com/ear__rae");
  }
});

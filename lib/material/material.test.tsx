import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { NextRequest } from "next/server";
import nextConfig from "@/next.config";
import { middleware } from "@/middleware";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import MaterialLayout, { metadata as materialMetadata } from "@/app/material/layout";
import MaterialPage from "@/app/material/page";
import MaterialSlugPage, { generateMetadata } from "@/app/material/[slug]/page";
import MaterialNotFound from "@/app/material/not-found";
import Presentation from "@/components/material/Presentation";
import { unlockMaterial } from "@/app/material/actions";
import {
  MATERIAL_COOKIE,
  MATERIAL_PASSWORD_ENV,
  accessToken,
  passwordsMatch,
  readMaterialPassword,
  timingSafeEqualString,
} from "@/lib/material/access";
import { materialGate } from "@/lib/material/session";
import { getMaterial } from "@/lib/material/registry";
import { slides } from "@/lib/material/slides";
import { SITE_URL } from "@/lib/site";

const { jar } = vi.hoisted(() => ({
  jar: {
    value: undefined as string | undefined,
    set: vi.fn(),
  },
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      name === "material_access" && jar.value ? { name, value: jar.value } : undefined,
    set: (name: string, value: string, options: unknown) => {
      jar.set(name, value, options);
      if (name === "material_access") jar.value = value;
    },
  }),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  redirect: (url: string) => {
    throw new Error(`REDIRECT:${url}`);
  },
  usePathname: () => "/material",
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("next/font/google", () => ({
  Inter_Tight: () => ({ className: "inter-tight" }),
}));

const password = "test password";

const hiddenCopy = [
  "El empleado que no se cansa",
  "Hacerle la vida más fácil.",
  "¿Qué es Grok Bot?",
  "Hágame un reporte.",
  "¿Arrancamos?",
  "Con memoria y bots ya armados",
  "Nunca pegue contraseñas en el chat.",
];

beforeEach(() => {
  jar.value = undefined;
  jar.set.mockClear();
  process.env.MATERIAL_PASSWORD = password;
});

afterAll(() => {
  delete process.env.MATERIAL_PASSWORD;
});

test("the password is read from MATERIAL_PASSWORD and spaces are kept", () => {
  expect(MATERIAL_PASSWORD_ENV).toBe("MATERIAL_PASSWORD");
  expect(readMaterialPassword({ MATERIAL_PASSWORD: "a b  c" })).toBe("a b  c");
  expect(readMaterialPassword({ MATERIAL_PASSWORD: "" })).toBeUndefined();
  expect(readMaterialPassword({})).toBeUndefined();
  expect(readFileSync(".env.example", "utf8")).toMatch(/^MATERIAL_PASSWORD=$/m);
  expect(readFileSync(".env.example", "utf8")).not.toMatch(/NEXT_PUBLIC_MATERIAL_PASSWORD/);
});

test("password comparison is exact, including spaces, and the token is not the password", async () => {
  expect(await passwordsMatch("test password", "test password")).toBe(true);
  expect(await passwordsMatch("test password ", "test password")).toBe(false);
  expect(await passwordsMatch("test  password", "test password")).toBe(false);
  expect(await passwordsMatch("Test password", "test password")).toBe(false);
  expect(timingSafeEqualString("abc", "abd")).toBe(false);
  expect(timingSafeEqualString("abc", "abc")).toBe(true);
  expect(timingSafeEqualString("ab", "abc")).toBe(false);

  const token = await accessToken("test password");
  expect(token).toMatch(/^[0-9a-f]{64}$/);
  expect(token).not.toContain("password");
  expect(token).not.toContain("test");
});

test("a wrong password is rejected and does not set a cookie", async () => {
  const form = new FormData();
  form.set("password", "nope");
  await expect(unlockMaterial({ error: "" }, form)).resolves.toEqual({
    error: "Contraseña incorrecta.",
  });
  expect(jar.set).not.toHaveBeenCalled();
  expect(await materialGate()).toBe("locked");
});

test("the correct password, spaces included, sets an httpOnly cookie and grants access", async () => {
  const form = new FormData();
  form.set("password", "test password");
  await expect(unlockMaterial({ error: "" }, form)).rejects.toThrow("REDIRECT:/material");
  expect(jar.set).toHaveBeenCalledWith(
    MATERIAL_COOKIE,
    await accessToken(password),
    expect.objectContaining({
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/material",
    }),
  );
  expect(await materialGate()).toBe("open");
});

test("a trailing space in the env password is not trimmed away", async () => {
  process.env.MATERIAL_PASSWORD = "test password ";
  const form = new FormData();
  form.set("password", "test password");
  await expect(unlockMaterial({ error: "" }, form)).resolves.toEqual({
    error: "Contraseña incorrecta.",
  });

  form.set("password", "test password ");
  await expect(unlockMaterial({ error: "" }, form)).rejects.toThrow("REDIRECT:/material");
});

test("the deployed cookie is secure", async () => {
  vi.stubEnv("NODE_ENV", "production");
  try {
    const form = new FormData();
    form.set("password", password);
    await expect(unlockMaterial({ error: "" }, form)).rejects.toThrow("REDIRECT:/material");
    expect(jar.set).toHaveBeenCalledWith(
      MATERIAL_COOKIE,
      expect.any(String),
      expect.objectContaining({ httpOnly: true, secure: true, sameSite: "lax", path: "/material" }),
    );
  } finally {
    vi.unstubAllEnvs();
    process.env.MATERIAL_PASSWORD = password;
  }
});

test("a missing password shows No disponible and hides the slides", async () => {
  delete process.env.MATERIAL_PASSWORD;
  expect(await materialGate()).toBe("unavailable");

  const page = await MaterialSlugPage({
    params: Promise.resolve({ slug: "presentacion" }),
    searchParams: Promise.resolve({}),
  });
  expect(page).toBeNull();
  render(await MaterialLayout({ children: page }));

  expect(screen.getByText("No disponible")).toBeInTheDocument();
  expect(screen.queryByLabelText("Contraseña")).not.toBeInTheDocument();
  for (const phrase of hiddenCopy) expect(document.body.textContent).not.toContain(phrase);
});

test("the list and a material page render no slide text until the cookie is valid", async () => {
  expect(await materialGate()).toBe("locked");
  const list = await MaterialPage();
  const deck = await MaterialSlugPage({
    params: Promise.resolve({ slug: "presentacion" }),
    searchParams: Promise.resolve({}),
  });
  const unknown = await MaterialSlugPage({
    params: Promise.resolve({ slug: "no-existe" }),
    searchParams: Promise.resolve({}),
  });
  expect(list).toBeNull();
  expect(deck).toBeNull();
  expect(unknown).toBeNull();

  render(await MaterialLayout({ children: deck }));
  expect(screen.getByLabelText("Contraseña")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
  for (const phrase of hiddenCopy) expect(document.body.textContent).not.toContain(phrase);

  const meta = await generateMetadata({ params: Promise.resolve({ slug: "presentacion" }) });
  expect(meta.title).toBe("Material");
  expect(JSON.stringify(meta)).not.toContain("El empleado que no se cansa");
});

test("a valid cookie shows the material list and the deck", async () => {
  jar.value = await accessToken(password);
  render(await MaterialLayout({ children: await MaterialPage() }));
  expect(screen.getByRole("link", { name: /El empleado que no se cansa/ })).toHaveAttribute(
    "href",
    "/material/presentacion",
  );
  expect(screen.getByText("Lo que necesita saber antes de empezar")).toBeInTheDocument();
});

test("an unknown slug 404s only after authentication", async () => {
  jar.value = await accessToken(password);
  await expect(
    MaterialSlugPage({
      params: Promise.resolve({ slug: "no-existe" }),
      searchParams: Promise.resolve({}),
    }),
  ).rejects.toThrow("NEXT_NOT_FOUND");
  expect(getMaterial("no-existe")).toBeUndefined();
  expect(getMaterial("presentacion")?.slug).toBe("presentacion");

  render(<MaterialNotFound />);
  expect(screen.getByText("No encontrado")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Material" })).toHaveAttribute("href", "/material");
});

test("keyboard navigation updates the counter and the visible slide", () => {
  render(<Presentation slides={slides} />);
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("1/10");
  expect(screen.getByRole("heading", { name: "El empleado que no se cansa" })).toBeInTheDocument();

  fireEvent.keyDown(window, { key: "ArrowLeft" });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("1/10");

  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("2/10");
  expect(screen.getByRole("heading", { name: "Mi intención" })).toBeInTheDocument();
  expect(screen.getByText("Hacerle la vida más fácil.")).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "El empleado que no se cansa" })).not.toBeInTheDocument();

  fireEvent.keyDown(window, { key: " " });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("3/10");

  fireEvent.keyDown(window, { key: "PageDown" });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("4/10");

  fireEvent.keyDown(window, { key: "PageUp" });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("3/10");

  fireEvent.keyDown(window, { key: "ArrowLeft" });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("2/10");
});

test("clicking the right and left halves moves between slides", () => {
  render(<Presentation slides={slides} />);
  const deck = screen.getByTestId("deck");
  vi.spyOn(deck, "getBoundingClientRect").mockReturnValue({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: 1000,
    bottom: 600,
    width: 1000,
    height: 600,
    toJSON() {
      return {};
    },
  });

  fireEvent.click(deck, { clientX: 800, clientY: 40 });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("2/10");
  fireEvent.click(deck, { clientX: 120, clientY: 40 });
  expect(screen.getByTestId("deck-counter")).toHaveTextContent("1/10");
});

test("material metadata is noindex and the route stays out of the sitemap and nav", async () => {
  expect(materialMetadata.robots).toEqual({ index: false, follow: false });
  const headers = await nextConfig.headers?.();
  expect(headers).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        source: "/material",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      }),
      expect.objectContaining({
        source: "/material/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      }),
    ]),
  );

  const rules = robots().rules;
  const list = Array.isArray(rules) ? rules : [rules];
  expect(JSON.stringify(list)).not.toContain("/material");
  expect(sitemap().map((item) => item.url).join("\n")).not.toContain("/material");
  expect(readFileSync("components/HeaderLinks.tsx", "utf8")).not.toContain("/material");
  expect(readFileSync("components/SiteHeader.tsx", "utf8")).not.toContain("/material");
});

test("robots.txt does not disallow /material and keeps the other rules", () => {
  expect(robots()).toEqual({
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  });
  const rules = robots().rules;
  const list = Array.isArray(rules) ? rules : [rules];
  expect(list).not.toEqual(
    expect.arrayContaining([expect.objectContaining({ disallow: "/material" })]),
  );
});

test("/material declares no canonical or hreflang and stays noindex", async () => {
  expect(materialMetadata.robots).toEqual({ index: false, follow: false });
  expect(materialMetadata.alternates).toEqual({ canonical: null, languages: {} });

  const locked = await generateMetadata({ params: Promise.resolve({ slug: "presentacion" }) });
  expect(locked.robots).toEqual({ index: false, follow: false });
  expect(locked.alternates).toBeUndefined();

  jar.value = await accessToken(password);
  const open = await generateMetadata({ params: Promise.resolve({ slug: "presentacion" }) });
  expect(open.robots).toEqual({ index: false, follow: false });
  expect(open.alternates).toBeUndefined();
  expect(JSON.stringify(open)).not.toContain("canonical");
});

test("middleware blocks unauthenticated material pages and marks the whole tree noindex", async () => {
  const blocked = await middleware(new NextRequest("http://localhost/material/presentacion"));
  expect(blocked.status).toBe(307);
  expect(blocked.headers.get("location")).toBe("http://localhost/material");
  expect(blocked.headers.get("x-robots-tag")).toBe("noindex, nofollow");

  const index = await middleware(new NextRequest("http://localhost/material"));
  expect(index.status).toBe(200);
  expect(index.headers.get("location")).toBeNull();
  expect(index.headers.get("x-robots-tag")).toBe("noindex, nofollow");

  const token = await accessToken(password);
  const allowed = await middleware(
    new NextRequest("http://localhost/material/presentacion", {
      headers: { cookie: `${MATERIAL_COOKIE}=${token}` },
    }),
  );
  expect(allowed.status).toBe(200);
  expect(allowed.headers.get("location")).toBeNull();
  expect(allowed.headers.get("x-robots-tag")).toBe("noindex, nofollow");

  const home = await middleware(new NextRequest("http://localhost/portafolio"));
  expect(home.headers.get("x-robots-tag")).toBeNull();
});

test("the deck copy stays on the ten slides and avoids forbidden brand language", () => {
  expect(slides.map((slide) => slide.title)).toEqual([
    "El empleado que no se cansa",
    "Mi intención",
    "¿Qué es Grok Bot?",
    "¿Cómo trabaja?",
    "Si viene de ChatGPT o Claude",
    "Lo que funciona, se repite",
    "Pídale como a un compañero nuevo",
    "Cómo empezar",
    "La asesoría",
    "¿Arrancamos?",
  ]);

  const source = [
    "lib/material/slides.ts",
    "components/material/slides-view.tsx",
    "components/material/Presentation.tsx",
    "components/material/PasswordGate.tsx",
    "components/material/MaterialIndex.tsx",
  ]
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  expect(source).not.toMatch(/SpaceXAI/i);
  expect(source).not.toMatch(/SpaceX(?!SI)/i);
  expect(source).not.toMatch(/oficial/i);
  expect(source).not.toMatch(/\$\s?\d/);

  const advisory = slides.find((slide) => slide.kind === "advisory");
  expect(advisory).toMatchObject({
    items: [
      "Diagnóstico previo de lo que le quita tiempo",
      "Una sesión de unos 90 minutos: aprende a usar Grok Bot y se va con sus primeras tareas funcionando",
      "7 días de dudas por WhatsApp",
    ],
  });
  expect(JSON.stringify(slides)).not.toMatch(/pain points|por vida|horas que se necesiten|base de cada bot/i);
  expect(JSON.stringify(advisory)).toMatch(/90 minutos/);
  expect(JSON.stringify(advisory)).toMatch(/7 días/);
});

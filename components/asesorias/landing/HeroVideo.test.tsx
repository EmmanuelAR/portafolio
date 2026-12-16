import { render, screen, waitFor } from "@testing-library/react";
import { HERO_VIDEO_URL } from "@/lib/asesoriaLanding";
import HeroVideo from "./HeroVideo";

const REEL = "https://www.instagram.com/reel/Df3oZighBw8/";
const EMBED_JS = "https://www.instagram.com/embed.js";
const TITLE = "Video de Emmanuel Agüero sobre automatización para negocios";

const recorded = vi.hoisted(() => ({
  src: "",
  strategy: "",
  onLoad: undefined as undefined | (() => void),
  onReady: undefined as undefined | (() => void),
}));

vi.mock("next/script", () => ({
  default: function Script(props: {
    src?: string;
    strategy?: string;
    onLoad?: () => void;
    onReady?: () => void;
  }) {
    recorded.src = props.src ?? "";
    recorded.strategy = props.strategy ?? "";
    recorded.onLoad = props.onLoad;
    recorded.onReady = props.onReady;
    return <script async src={props.src} data-strategy={props.strategy} />;
  },
}));

test("the hero reel url is the clean instagram permalink", () => {
  expect(HERO_VIDEO_URL).toBe(REEL);
  expect(HERO_VIDEO_URL).not.toContain("?");
});

test("an empty hero url shows neither a photo nor a placeholder", () => {
  const { container } = render(<HeroVideo url="" label="Ver el reel en Instagram" title={TITLE} />);
  expect(container).toBeEmptyDOMElement();
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});

test("the hero reel is the official instagram embed on the first paint", () => {
  const process = vi.fn();
  const view = window as Window & { instgrm?: { Embeds: { process: () => void } } };
  view.instgrm = { Embeds: { process } };

  render(<HeroVideo label="Ver el reel en Instagram" title={TITLE} />);

  const embed = document.querySelector("blockquote.instagram-media");
  expect(embed).toHaveAttribute("data-instgrm-permalink", REEL);
  expect(embed).toHaveAttribute("data-instgrm-version", "14");
  expect(embed).toHaveAttribute("title", TITLE);
  expect(embed?.querySelector("a")).toHaveAttribute("href", REEL);
  expect(document.querySelector("iframe")).toBeNull();
  expect(document.querySelector("img")).toBeNull();
  expect(embed?.parentElement?.className).toContain("max-w-[400px]");
  expect(embed?.parentElement?.className).toContain("min-h-[");
  expect(embed?.parentElement?.className).not.toContain("lg:max-w-none");
  expect(embed?.parentElement?.className).not.toContain("aspect-[9/16]");

  expect(recorded.src).toBe(EMBED_JS);
  expect(recorded.strategy).toBe("afterInteractive");
  expect(process).toHaveBeenCalled();
  const callsAfterMount = process.mock.calls.length;
  (recorded.onReady ?? recorded.onLoad)?.();
  expect(process.mock.calls.length).toBeGreaterThan(callsAfterMount);

  delete view.instgrm;
});

test("the instagram iframe keeps the descriptive title", async () => {
  render(<HeroVideo label="Ver el reel en Instagram" title={TITLE} />);
  const host = document.querySelector("blockquote.instagram-media")?.parentElement;
  expect(host).toBeTruthy();
  const frame = document.createElement("iframe");
  host?.appendChild(frame);
  await waitFor(() => expect(frame).toHaveAttribute("title", TITLE));
  frame.title = "";
  host?.appendChild(document.createElement("span"));
  await waitFor(() => expect(frame).toHaveAttribute("title", TITLE));
});

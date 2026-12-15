import { render, screen } from "@testing-library/react";
import { HERO_VIDEO_POSTER, HERO_VIDEO_URL } from "@/lib/asesoriaLanding";
import HeroVideo from "./HeroVideo";

const REEL = "https://www.instagram.com/reel/Df3oZighBw8/";

test("the hero reel url is the clean instagram permalink", () => {
  expect(HERO_VIDEO_URL).toBe(REEL);
  expect(HERO_VIDEO_URL).not.toContain("?");
});

test("an empty hero url shows neither a photo nor a placeholder", () => {
  const { container } = render(
    <HeroVideo url="" label="Ver el reel en Instagram" title="Video de Emmanuel Agüero sobre automatización para negocios" />
  );
  expect(container).toBeEmptyDOMElement();
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});

test("the hero reel reserves a 9:16 box and waits for a click before the iframe", () => {
  render(<HeroVideo label="Ver el reel en Instagram" title="Video de Emmanuel Agüero sobre automatización para negocios" />);
  expect(document.querySelector("blockquote.instagram-media")).toBeNull();
  expect(document.querySelector("iframe")).toBeNull();
  const poster = screen.getByRole("link", { name: "Ver el reel en Instagram" });
  expect(poster).toHaveAttribute("href", REEL);
  expect(poster.parentElement?.className).toContain("aspect-[9/16]");
  expect(decodeURIComponent(poster.querySelector("img")?.getAttribute("src") ?? "")).toContain(
    HERO_VIDEO_POSTER.src
  );
});

import { render, screen } from "@testing-library/react";
import { HERO_VIDEO_URL } from "@/lib/asesoriaLanding";
import HeroVideo from "./HeroVideo";

const REEL = "https://www.instagram.com/reel/Df3oZighBw8/";

test("the hero reel url is the clean instagram permalink", () => {
  expect(HERO_VIDEO_URL).toBe(REEL);
  expect(HERO_VIDEO_URL).not.toContain("?");
});

test("an empty hero url shows neither a photo nor a placeholder", () => {
  const { container } = render(<HeroVideo url="" label="Ver el reel en Instagram" />);
  expect(container).toBeEmptyDOMElement();
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});

test("the hero reel uses the instagram embed and reserves a 9:16 box", () => {
  render(<HeroVideo label="Ver el reel en Instagram" />);
  const quote = document.querySelector("blockquote.instagram-media");
  expect(quote).toHaveAttribute("data-instgrm-permalink", REEL);
  expect(quote?.parentElement?.className).toContain("aspect-[9/16]");
  expect(screen.getByRole("link", { name: "Ver el reel en Instagram" })).toHaveAttribute("href", REEL);
});

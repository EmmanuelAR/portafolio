import { render, screen } from "@testing-library/react";
import { HERO_VIDEO_URL } from "@/lib/asesoriaLanding";
import HeroVideo from "./HeroVideo";

test("an empty hero url shows the talk photo and no embed", () => {
  expect(HERO_VIDEO_URL).toBe("");
  render(<HeroVideo label="Ver el video en Instagram" />);
  expect(screen.getByRole("img", { name: "Emmanuel Agüero dando una charla" })).toBeInTheDocument();
  expect(document.querySelector("blockquote.instagram-media")).toBeNull();
});

test("a hero instagram url uses the same embed as the reel", () => {
  const url = "https://www.instagram.com/reel/AbCdEf/";
  render(<HeroVideo url={url} label="Ver el video en Instagram" />);
  expect(document.querySelector("blockquote.instagram-media")).toHaveAttribute("data-instgrm-permalink", url);
  expect(screen.getByRole("link", { name: "Ver el video en Instagram" })).toHaveAttribute("href", url);
  expect(screen.queryByRole("img", { name: "Emmanuel Agüero dando una charla" })).not.toBeInTheDocument();
});

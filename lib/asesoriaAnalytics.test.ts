import { captureUtm, readUtm, trackAdvisory } from "./asesoriaAnalytics";

beforeEach(() => {
  sessionStorage.clear();
  delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
  delete window.fbq;
  window.history.pushState({}, "", "/asesorias");
});

test("capture keeps utm source, medium, campaign, and content for later events", () => {
  window.history.pushState(
    {},
    "",
    "/asesorias?utm_source=instagram&utm_medium=social&utm_campaign=reel&utm_content=bio&fbclid=abc"
  );
  captureUtm();
  expect(readUtm()).toEqual({
    utm_source: "instagram",
    utm_medium: "social",
    utm_campaign: "reel",
    utm_content: "bio",
  });

  process.env.NEXT_PUBLIC_META_PIXEL_ID = "123456789012345";
  const fbq = vi.fn();
  window.fbq = fbq;
  trackAdvisory("cta_click", { button_id: "hero_primary", location: "hero" });
  const custom = fbq.mock.calls.filter((call) => call[0] === "trackCustom" && call[1] === "cta_click");
  expect(custom.at(-1)?.[2]).toMatchObject({
    utm_source: "instagram",
    utm_medium: "social",
    utm_campaign: "reel",
    utm_content: "bio",
  });
  expect(custom.at(-1)?.[2]).not.toHaveProperty("fbclid");
});

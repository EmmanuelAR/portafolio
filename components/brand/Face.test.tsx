import { render } from "@testing-library/react";
import { Face } from "./Face";

test("header faces use the 96px source instead of the 800px master", () => {
  const { container } = render(<Face expression="smile" />);
  const img = container.querySelector("img");
  expect(img).toHaveAttribute("src", "/brand/avatar-smile-96.webp");
  expect(img?.getAttribute("src")).not.toMatch(/avatar-smile\.webp$/);
});

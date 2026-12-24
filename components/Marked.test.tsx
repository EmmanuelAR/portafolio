import { render } from "@testing-library/react";
import Marked from "./Marked";

test("renders marks from markup", () => {
  const { container } = render(
    <Marked text="a ==blue== b" />
  );
  const marks = container.querySelectorAll("mark");
  expect(marks).toHaveLength(1);
  expect(marks[0]).toHaveClass("hl");
  expect(marks[0]).toHaveAttribute("data-draw");
  expect(container.textContent).toBe("a blue b");
});

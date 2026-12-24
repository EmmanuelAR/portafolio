import { act, render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/lib/i18n";
import CVModal from "./CVModal";

test("the CV opens as a modal dialog and unloads the PDF when it closes", () => {
  // jsdom has the element but not its methods.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
  render(
    <LanguageProvider initialLang="es">
      <CVModal />
    </LanguageProvider>
  );
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(document.querySelector("iframe")).toBeNull();

  act(() => void window.dispatchEvent(new CustomEvent("open-cv")));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(document.querySelector("iframe")).not.toBeNull();
  expect(document.body.style.overflow).toBe("hidden");

  act(() => screen.getByRole("button", { name: "cerrar" }).click());
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(document.querySelector("iframe")).toBeNull();
  expect(document.body.style.overflow).toBe("");
});

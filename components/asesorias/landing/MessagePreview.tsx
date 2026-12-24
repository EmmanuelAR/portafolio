"use client";

import { useMarks } from "@/components/marker/MarksProvider";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import { whatsappUrl } from "@/lib/asesorias";

/** The WhatsApp message the visitor is writing by marking problems: what you read is what gets sent. */
export default function MessagePreview({ copy, message }: { copy: LandingCopy; message: string }) {
  const { count, clear } = useMarks();
  const written = count > 0;

  return (
    <div id="tu-mensaje" className="mt-8 max-w-2xl sm:mt-10">
      <p className="mono-label" id="tu-mensaje-label">
        {copy.messageLabel}
      </p>
      {/* Always mounted, so screen readers hear each change. */}
      <p
        role="status"
        aria-labelledby="tu-mensaje-label"
        className={`mt-3 rounded-card border p-4 leading-relaxed sm:p-5 ${
          written ? "border-line bg-paper text-ink" : "border-dashed border-ink-3 text-ink-2"
        }`}
      >
        {written ? message : copy.messageEmpty}
      </p>
      {written && (
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
          <a
            href={whatsappUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full sm:w-auto"
            onClick={() =>
              trackAdvisory(
                "cta_click",
                {
                  button_id: "problems_send",
                  package: "",
                  location: "problemas",
                  type: "whatsapp",
                  marks: String(count),
                },
                { contact: true }
              )
            }
          >
            {copy.messageSend}
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 cursor-pointer items-center justify-center text-ink-2 underline underline-offset-4 hover:text-ink"
            onClick={clear}
          >
            {copy.messageClear}
          </button>
        </div>
      )}
    </div>
  );
}

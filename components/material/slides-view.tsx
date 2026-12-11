"use client";

import type { CSSProperties } from "react";
import type { Slide } from "@/lib/material/slides";

export type DeckLayout = "stage" | "flow";

const ink = "#14151D";
const muted = "#6E6E73";
const card = "#F9F8F6";
const purple = "#9159FE";
const ramp = ["#EFEAFB", "#E6DCF9", "#DCD0F7", "#D0B8FB", "#C5A7FE"] as const;

function px(layout: DeckLayout, stage: number, flow: number): number {
  return layout === "stage" ? stage : flow;
}

function Title({ children, size }: { children: string; size: number }) {
  return (
    <h1
      style={{
        margin: 0,
        fontSize: size,
        lineHeight: 0.98,
        letterSpacing: "-0.045em",
        fontWeight: 600,
        textWrap: "balance",
      }}
    >
      {children}
    </h1>
  );
}

function Frame({
  layout,
  dark,
  children,
}: {
  layout: DeckLayout;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        boxSizing: "border-box",
        height: layout === "stage" ? "100%" : "auto",
        minHeight: layout === "flow" ? "100dvh" : undefined,
        display: "flex",
        flexDirection: "column",
        padding: layout === "stage" ? "84px 92px 78px" : "32px 22px 96px",
        background: dark
          ? "linear-gradient(155deg, #0C0320 0%, #3A1878 48%, #8C5FED 100%)"
          : "#FFFFFF",
        color: dark ? "#FFFFFF" : ink,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {dark ? (
        <div
          aria-hidden
          style={{
            position: "absolute",
            width: px(layout, 680, 260),
            height: px(layout, 680, 260),
            borderRadius: "50%",
            right: px(layout, -100, -70),
            top: px(layout, -140, -50),
            background:
              "radial-gradient(circle, rgba(255,255,255,0.18), rgba(255,255,255,0) 68%)",
            pointerEvents: "none",
          }}
        />
      ) : null}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Badge({
  children,
  layout,
  background = purple,
  color = "#FFFFFF",
  size,
}: {
  children: React.ReactNode;
  layout: DeckLayout;
  background?: string;
  color?: string;
  size?: number;
}) {
  const box = size ?? px(layout, 64, 40);
  return (
    <span
      style={{
        width: box,
        height: box,
        borderRadius: 999,
        background,
        color,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 600,
        fontSize: px(layout, 28, 18),
        flex: "none",
      }}
    >
      {children}
    </span>
  );
}

function NumberBadge({ n, layout }: { n: number; layout: DeckLayout }) {
  return (
    <Badge layout={layout}>
      {n}
    </Badge>
  );
}

function grid(layout: DeckLayout, columns: number): CSSProperties {
  return {
    display: "grid",
    gridTemplateColumns:
      layout === "stage" ? `repeat(${columns}, minmax(0, 1fr))` : "minmax(0, 1fr)",
    gap: px(layout, 24, 12),
    alignContent: "start",
    marginTop: px(layout, 40, 20),
  };
}

function cardStyle(layout: DeckLayout, background = card): CSSProperties {
  return {
    background,
    borderRadius: px(layout, 28, 22),
    padding: layout === "stage" ? "32px 36px" : "18px 18px",
    minWidth: 0,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  };
}

function Cover({
  title,
  subtitle,
  footer,
  layout,
}: {
  title: string;
  subtitle?: string;
  footer: string;
  layout: DeckLayout;
}) {
  return (
    <Frame layout={layout} dark>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Title size={subtitle ? px(layout, 92, 42) : px(layout, 120, 52)}>{title}</Title>
        {subtitle ? (
          <p
            style={{
              margin: `${px(layout, 28, 14)}px 0 0`,
              maxWidth: layout === "stage" ? 860 : "100%",
              fontSize: px(layout, 40, 22),
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              fontWeight: 500,
              color: "rgba(255,255,255,0.88)",
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.28)", paddingTop: px(layout, 22, 16) }}>
        <p
          style={{
            margin: 0,
            maxWidth: layout === "stage" ? 1100 : "100%",
            fontSize: px(layout, 22, 14),
            lineHeight: 1.4,
            color: "rgba(255,255,255,0.78)",
          }}
        >
          {footer}
        </p>
      </div>
    </Frame>
  );
}

function Compare({
  slide,
  layout,
}: {
  slide: Extract<Slide, { kind: "compare" }>;
  layout: DeckLayout;
}) {
  const header = (background: string, color: string): CSSProperties => ({
    background,
    color,
    borderRadius: 999,
    padding: layout === "stage" ? "16px 22px" : "12px 14px",
    fontSize: px(layout, 22, 14),
    fontWeight: 600,
    textAlign: "left",
    letterSpacing: "-0.02em",
  });
  const cell = (background: string): CSSProperties => ({
    background,
    color: ink,
    borderRadius: 18,
    padding: layout === "stage" ? "14px 20px" : "12px 14px",
    fontSize: px(layout, 22, 15),
    fontWeight: 500,
    lineHeight: 1.25,
    textAlign: "left",
    verticalAlign: "middle",
  });

  return (
    <Frame layout={layout}>
      <Title size={px(layout, 58, 32)}>{slide.title}</Title>
      <div style={{ flex: 1, minHeight: 0, overflowX: layout === "flow" ? "auto" : "visible", marginTop: px(layout, 20, 16) }}>
        <table
          style={{
            width: "100%",
            height: layout === "stage" ? "100%" : "auto",
            minWidth: layout === "flow" ? 640 : undefined,
            borderCollapse: "separate",
            borderSpacing: layout === "stage" ? "12px 10px" : "8px 8px",
            tableLayout: "fixed",
          }}
        >
          <colgroup>
            <col style={{ width: "24%" }} />
            <col style={{ width: "38%" }} />
            <col style={{ width: "38%" }} />
          </colgroup>
          <thead>
            <tr>
              <th />
              <th scope="col" style={header(card, ink)}>
                {slide.headers[1]}
              </th>
              <th scope="col" style={header("#6B3FD4", "#FFFFFF")}>
                {slide.headers[2]}
              </th>
            </tr>
          </thead>
          <tbody>
            {slide.rows.map((row, index) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  style={{
                    color: ink,
                    fontSize: px(layout, 22, 15),
                    fontWeight: 600,
                    textAlign: "left",
                    letterSpacing: "-0.02em",
                    paddingRight: 8,
                    verticalAlign: "middle",
                  }}
                >
                  {row.label}
                </th>
                <td style={cell(card)}>{row.typical}</td>
                <td style={cell(ramp[index] ?? ramp[ramp.length - 1])}>{row.grok}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

export default function SlideView({ slide, layout }: { slide: Slide; layout: DeckLayout }) {
  switch (slide.kind) {
    case "cover":
      return (
        <Cover title={slide.title} subtitle={slide.subtitle} footer={slide.footer} layout={layout} />
      );
    case "intention":
      return (
        <Frame layout={layout}>
          <Title size={px(layout, 72, 36)}>{slide.title}</Title>
          <p
            style={{
              margin: `${px(layout, 36, 18)}px 0 0`,
              maxWidth: layout === "stage" ? 1400 : "100%",
              fontSize: px(layout, 64, 30),
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              fontWeight: 600,
            }}
          >
            {slide.lead}
          </p>
          <div style={{ ...cardStyle(layout), marginTop: px(layout, 48, 24), maxWidth: layout === "stage" ? 1500 : "100%" }}>
            <p style={{ margin: 0, fontSize: px(layout, 32, 18), lineHeight: 1.35 }}>{slide.body}</p>
          </div>
        </Frame>
      );
    case "parts":
      return (
        <Frame layout={layout}>
          <Title size={px(layout, 72, 36)}>{slide.title}</Title>
          <p
            style={{
              margin: `${px(layout, 18, 10)}px 0 0`,
              fontSize: px(layout, 32, 18),
              color: muted,
              letterSpacing: "-0.02em",
            }}
          >
            {slide.subtitle}
          </p>
          <p style={{ margin: `${px(layout, 28, 16)}px 0 0`, fontSize: px(layout, 28, 16), fontWeight: 600 }}>
            {slide.label}
          </p>
          <div style={{ ...grid(layout, 3), marginTop: px(layout, 20, 12) }}>
            {slide.cards.map((text, index) => (
              <div key={text} style={{ ...cardStyle(layout), minHeight: layout === "stage" ? 280 : undefined }}>
                <NumberBadge n={index + 1} layout={layout} />
                <p
                  style={{
                    margin: `${px(layout, 28, 14)}px 0 0`,
                    fontSize: px(layout, 32, 18),
                    lineHeight: 1.25,
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </Frame>
      );
    case "how":
      return (
        <Frame layout={layout}>
          <Title size={px(layout, 72, 36)}>{slide.title}</Title>
          <div style={grid(layout, 3)}>
            {slide.cards.map((text, index) => (
              <div key={text} style={{ ...cardStyle(layout), minHeight: layout === "stage" ? 300 : undefined }}>
                <NumberBadge n={index + 1} layout={layout} />
                <p
                  style={{
                    margin: `${px(layout, 28, 14)}px 0 0`,
                    fontSize: px(layout, 32, 18),
                    lineHeight: 1.3,
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </Frame>
      );
    case "compare":
      return <Compare slide={slide} layout={layout} />;
    case "repeat":
      return (
        <Frame layout={layout}>
          <Title size={px(layout, 72, 36)}>{slide.title}</Title>
          <div style={{ flex: 1, display: "flex", alignItems: "center", marginTop: px(layout, 28, 18) }}>
            <div style={{ ...cardStyle(layout), height: "auto", padding: layout === "stage" ? "56px 60px" : "22px 20px" }}>
              <p
                style={{
                  margin: 0,
                  fontSize: px(layout, 48, 24),
                  lineHeight: 1.25,
                  letterSpacing: "-0.03em",
                  fontWeight: 500,
                }}
              >
                {slide.body}
              </p>
            </div>
          </div>
        </Frame>
      );
    case "ask":
      return (
        <Frame layout={layout}>
          <Title size={px(layout, 68, 34)}>{slide.title}</Title>
          <div style={grid(layout, 2)}>
            <div style={{ ...cardStyle(layout), minHeight: layout === "stage" ? 340 : undefined }}>
              <Badge layout={layout} background="#E6E6E8" color={muted}>
                ✗
              </Badge>
              <p
                style={{
                  margin: `${px(layout, 28, 14)}px 0 0`,
                  fontSize: px(layout, 36, 20),
                  lineHeight: 1.25,
                  fontWeight: 600,
                  color: muted,
                  letterSpacing: "-0.03em",
                }}
              >
                {slide.bad}
              </p>
            </div>
            <div style={{ ...cardStyle(layout, "#EFEAFB"), minHeight: layout === "stage" ? 340 : undefined }}>
              <Badge layout={layout}>✓</Badge>
              <p
                style={{
                  margin: `${px(layout, 28, 14)}px 0 0`,
                  fontSize: px(layout, 36, 20),
                  lineHeight: 1.25,
                  fontWeight: 600,
                  letterSpacing: "-0.03em",
                }}
              >
                {slide.good}
              </p>
            </div>
          </div>
        </Frame>
      );
    case "start":
      return (
        <Frame layout={layout}>
          <Title size={px(layout, 72, 36)}>{slide.title}</Title>
          <div style={grid(layout, 2)}>
            {slide.steps.map((step, index) => (
              <div key={step} style={{ ...cardStyle(layout), flexDirection: "row", alignItems: "center", gap: px(layout, 24, 14), minHeight: layout === "stage" ? 168 : undefined }}>
                <NumberBadge n={index + 1} layout={layout} />
                <p
                  style={{
                    margin: 0,
                    fontSize: px(layout, 32, 18),
                    lineHeight: 1.25,
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
          <p style={{ margin: `${px(layout, 22, 16)}px 0 0`, fontSize: px(layout, 24, 15), color: muted }}>
            {slide.note}
          </p>
        </Frame>
      );
    case "advisory":
      return (
        <Frame layout={layout}>
          <Title size={px(layout, 72, 36)}>{slide.title}</Title>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: px(layout, 16, 10),
              marginTop: px(layout, 32, 18),
              flex: layout === "stage" ? 1 : undefined,
              minHeight: 0,
            }}
          >
            {slide.items.map((item, index) => (
              <div
                key={item}
                style={{
                  ...cardStyle(layout),
                  flexDirection: "row",
                  alignItems: "center",
                  gap: px(layout, 22, 12),
                  height: "auto",
                  flex: layout === "stage" ? 1 : undefined,
                  padding: layout === "stage" ? "8px 32px" : "14px 16px",
                }}
              >
                <NumberBadge n={index + 1} layout={layout} />
                <p
                  style={{
                    margin: 0,
                    fontSize: px(layout, 30, 17),
                    lineHeight: 1.25,
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: px(layout, 18, 12),
              background: purple,
              color: "#FFFFFF",
              borderRadius: px(layout, 28, 22),
              padding: layout === "stage" ? "26px 32px" : "16px 18px",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: px(layout, 30, 18),
                lineHeight: 1.25,
                fontWeight: 600,
                letterSpacing: "-0.03em",
              }}
            >
              {slide.closing}
            </p>
          </div>
        </Frame>
      );
    default: {
      const exhaustive: never = slide;
      return exhaustive;
    }
  }
}

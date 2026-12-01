"use client";

import Link from "next/link";
import Drawer from "@mui/material/Drawer";
import { SOLACE } from "@/styles/solace";
import { SHELL_PHONE_MAX_CONTENT_WIDTH_PX } from "@/shell/chrome";

/** Mobile Menu sheet (Figma 12019:1913) — every tile goes to an existing form. */
const MENU_ITEMS: { label: string; href: string; icon: string }[] = [
  { label: "Medication", href: "/log?type=medication", icon: "menu-medication" },
  { label: "Symptom", href: "/log?type=symptom", icon: "menu-symptom" },
  { label: "BP", href: "/log?type=blood_pressure", icon: "menu-bp" },
  { label: "Water", href: "/log?type=water", icon: "menu-water" },
  { label: "Electrolytes", href: "/log?type=electrolyte", icon: "menu-electrolytes" },
  { label: "Mood", href: "/log?type=mood", icon: "menu-mood" },
  { label: "Event", href: "/log?type=event", icon: "menu-event" },
  { label: "Import", href: "/import", icon: "menu-import" },
];

const CHIPS: { label: string; href: string }[] = [
  { label: "Symptom", href: "/log?type=symptom" },
  { label: "Watch Import", href: "/import" },
  { label: "Water", href: "/log?type=water" },
];

export function QuickLogMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          "aria-label": "Quick log menu",
          sx: {
            maxWidth: SHELL_PHONE_MAX_CONTENT_WIDTH_PX,
            mx: "auto",
            bgcolor: SOLACE.white,
            borderTopLeftRadius: "32px",
            borderTopRightRadius: "32px",
            pt: "20px",
            px: "24px",
            pb: "calc(40px + env(safe-area-inset-bottom))",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "18px",
            boxSizing: "border-box",
            fontFamily: 'var(--font-geist-sans), "Geist", system-ui, sans-serif',
          },
        },
        backdrop: { sx: { bgcolor: "rgba(30, 38, 23, 0.45)" } },
      }}
    >
      <p
        style={{
          margin: 0,
          width: "100%",
          fontSize: 19,
          fontWeight: 700,
          lineHeight: "normal",
          color: SOLACE.ink,
        }}
      >
        What would you like to track today?
      </p>

      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 20,
          borderRadius: 24,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          backgroundImage: `linear-gradient(163.18deg, ${SOLACE.quickLogFrom} 0%, ${SOLACE.quickLogTo} 100%)`,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "-0.48px",
            lineHeight: "normal",
            color: SOLACE.white,
          }}
        >
          Quick Log...
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {CHIPS.map((chip) => (
            <Link
              key={chip.label}
              href={chip.href}
              onClick={onClose}
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: 999,
                padding: "5px 10px",
                fontSize: 12,
                fontWeight: 500,
                lineHeight: "normal",
                color: SOLACE.white,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              {chip.label}
            </Link>
          ))}
        </div>
      </div>

      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          rowGap: 18,
          justifyItems: "center",
        }}
      >
        {MENU_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onClose}
            style={{
              width: 76,
              maxWidth: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              textDecoration: "none",
            }}
          >
            <span
              style={{
                width: 56,
                height: 56,
                borderRadius: 999,
                background: SOLACE.linen,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={`/icons/solace/${item.icon}.svg`}
                alt=""
                width={20}
                height={20}
                style={{ display: "block" }}
              />
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 400,
                lineHeight: "normal",
                color: SOLACE.muted,
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick log menu"
        style={{
          width: 56,
          height: 56,
          borderRadius: 999,
          border: "none",
          background: SOLACE.ink,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          padding: 0,
          flexShrink: 0,
        }}
      >
        <img src="/icons/solace/menu-x.svg" alt="" width={24} height={24} />
      </button>
    </Drawer>
  );
}

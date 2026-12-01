"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { TodayDashboardSummary } from "@/dashboard/summary";
import {
  DASHBOARD_COPY,
  formatLatestBp,
  formatWaterOz,
} from "@/dashboard/copy";
import { logoutAction } from "@/auth/actions";
import { SOLACE } from "@/styles/solace";
import { QuickLogMenu } from "@/dashboard/QuickLogMenu";

/** Solace Home (Figma `home` 12006:3242) — same data, new look. */

const MOODS = [
  { key: "bad", label: "Bad" },
  { key: "low", label: "Low" },
  { key: "okay", label: "Okay" },
  { key: "good", label: "Good" },
  { key: "great", label: "Great" },
] as const;

const QUICK_LOG = [
  { label: "Meds", icon: "ql-meds" },
  { label: "BP", icon: "ql-bp" },
  { label: "Water", icon: "ql-water" },
  { label: "Import", icon: "ql-import" },
] as const;

const sectionTitle: CSSProperties = {
  margin: 0,
  fontSize: 18,
  fontWeight: 600,
  lineHeight: "normal",
  color: SOLACE.ink,
};

const pillButton: CSSProperties = {
  height: 46,
  borderRadius: 999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  fontSize: 15,
  fontWeight: 600,
  lineHeight: "normal",
  color: SOLACE.ink,
  textDecoration: "none",
  whiteSpace: "nowrap",
  border: "none",
  cursor: "pointer",
  fontFamily: "inherit",
  boxSizing: "border-box",
};

function RecapTile({
  icon,
  label,
  value,
  testId,
  ariaLabel,
}: {
  icon: string;
  label: string;
  value: ReactNode;
  testId: string;
  ariaLabel?: string;
}) {
  return (
    <div
      style={{
        background: SOLACE.white,
        border: `1px solid ${SOLACE.border}`,
        borderRadius: 22,
        padding: 14,
        display: "flex",
        alignItems: "center",
        gap: 12,
        minWidth: 0,
        boxSizing: "border-box",
      }}
    >
      <span
        aria-hidden
        style={{
          width: 38,
          height: 38,
          flexShrink: 0,
          borderRadius: 12,
          background: SOLACE.mist,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={`/icons/solace/${icon}.svg`} alt="" width={18} height={18} />
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
        <span
          style={{
            fontSize: 12,
            fontWeight: 400,
            lineHeight: "normal",
            color: SOLACE.lichen,
            // Live card titles are longer than Figma's ("Meds taken today"): wrap, don't clip.
            overflowWrap: "anywhere",
          }}
        >
          {label}
        </span>
        <span
          data-testid={testId}
          aria-label={ariaLabel}
          style={{
            fontSize: 17,
            fontWeight: 700,
            lineHeight: "normal",
            color: SOLACE.ink,
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

export type DashboardScreenProps = {
  summary: TodayDashboardSummary;
  username: string;
  greeting: string;
};

export function DashboardScreen({
  summary,
  username,
  greeting,
}: DashboardScreenProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  // Laura's avatar photo; other accounts (Demo) fall back to their initial.
  const avatarSrc = username === "Laura" ? "/images/avatar-laura.png" : null;
  const openMenu = () => setMenuOpen(true);

  return (
    <main
      data-testid="dashboard-main"
      style={{
        boxSizing: "border-box",
        width: "100%",
        padding: "24px 24px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 22,
        color: SOLACE.ink,
      }}
    >
      {/* Header — Figma 12014:2974 */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt=""
              width={46}
              height={46}
              style={{
                width: 46,
                height: 46,
                flexShrink: 0,
                borderRadius: 999,
                objectFit: "cover",
                display: "block",
              }}
            />
          ) : (
            <span
              aria-hidden
              style={{
                width: 46,
                height: 46,
                flexShrink: 0,
                borderRadius: 999,
                background: SOLACE.mist,
                color: SOLACE.moss,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {username.slice(0, 1).toUpperCase()}
            </span>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
            <span style={{ fontSize: 13, fontWeight: 400, lineHeight: "normal", color: SOLACE.lichen }}>
              {greeting}
            </span>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, lineHeight: "normal", color: SOLACE.ink }}>
              {username}
            </h1>
          </div>
        </div>
        <form action={logoutAction} style={{ margin: 0 }}>
          <button
            type="submit"
            aria-label="Sign out"
            title="Sign out"
            data-testid="sign-out"
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: SOLACE.white,
              border: `1px solid ${SOLACE.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <img src="/icons/solace/logout.svg" alt="" width={20} height={20} />
          </button>
        </form>
      </header>

      {/* Daily check-in card — Figma 12006:3259 */}
      <section
        aria-label="Daily check-in"
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 28,
          padding: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 16,
          backgroundImage: `linear-gradient(to bottom, ${SOLACE.checkinFrom}, ${SOLACE.checkinTo})`,
        }}
      >
        <span aria-hidden style={{ position: "absolute", right: -66, top: -60, width: 200, height: 200, borderRadius: 999, background: "rgba(158, 181, 103, 0.22)" }} />
        <span aria-hidden style={{ position: "absolute", right: -26, top: -20, width: 120, height: 120, borderRadius: 999, background: "rgba(158, 181, 103, 0.25)" }} />

        <span
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0.12)",
            fontSize: 12,
            fontWeight: 500,
            lineHeight: "normal",
            color: SOLACE.white,
          }}
        >
          <img src="/icons/solace/sparkles.svg" alt="" width={14} height={14} />
          Daily check-in
        </span>

        <h2
          style={{
            position: "relative",
            margin: 0,
            fontSize: 22,
            fontWeight: 700,
            lineHeight: "28px",
            letterSpacing: "-0.44px",
            color: SOLACE.white,
          }}
        >
          How are you feeling?
        </h2>

        <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "space-between", gap: 4 }}>
          {MOODS.map((mood) => (
            <Link
              key={mood.key}
              href="/log?type=mood"
              aria-label={`Log mood: ${mood.label}`}
              style={{ display: "block", width: 52, height: 52, flexShrink: 1, minWidth: 0 }}
            >
              <img
                src={`/icons/solace/mood-${mood.key}.svg`}
                alt=""
                width={52}
                height={52}
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </Link>
          ))}
        </div>

        <div style={{ position: "relative", width: "100%", display: "flex", gap: 10 }}>
          <Link
            href="/log?type=mood"
            style={{ ...pillButton, flex: "1 1 0", minWidth: 0, padding: "0 24px", background: SOLACE.sage }}
          >
            <img src="/icons/solace/check.svg" alt="" width={20} height={20} />
            Log Mood
          </Link>
          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            style={{ ...pillButton, flexShrink: 0, padding: "0 18px", background: SOLACE.white }}
          >
            <img src="/icons/solace/pencil.svg" alt="" width={20} height={20} />
            Log Symptom
          </button>
        </div>
      </section>

      {/* Quick Log — Figma 12006:3305 (opens the Mobile Menu sheet) */}
      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 style={sectionTitle}>Quick Log</h2>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {QUICK_LOG.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              style={{
                width: 76,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              <span
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: SOLACE.white,
                  border: `1px solid ${SOLACE.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                }}
              >
                <img src={`/icons/solace/${item.icon}.svg`} alt="" width={24} height={24} />
              </span>
              <span style={{ fontSize: 13, fontWeight: 500, lineHeight: "normal", color: SOLACE.muted }}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Today's Recap — Figma 12006:3331 */}
      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={sectionTitle}>Today&apos;s Recap</h2>
          <Link
            href="/analytics"
            style={{ fontSize: 14, fontWeight: 500, lineHeight: "normal", color: SOLACE.moss, textDecoration: "none" }}
          >
            See More
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
          <RecapTile icon="tile-bp" label={DASHBOARD_COPY["dashboard.metric.bp_count"]} value={summary.bpCount} testId="dashboard-bp-count" />
          <RecapTile icon="tile-bp-latest" label={DASHBOARD_COPY["dashboard.metric.bp_latest"]} value={formatLatestBp(summary.latestBp)} testId="dashboard-bp-latest" />
          <RecapTile icon="tile-meds" label={DASHBOARD_COPY["dashboard.metric.meds_count"]} value={summary.medsCount} testId="dashboard-meds-count" />
          <RecapTile icon="tile-water" label={DASHBOARD_COPY["dashboard.metric.water_total"]} value={formatWaterOz(summary.waterTotalOz)} testId="dashboard-water-total" />
          <RecapTile
            icon="tile-electrolytes"
            label="Electrolytes"
            value={summary.electrolytesTaken ? DASHBOARD_COPY["dashboard.metric.electrolytes_taken"] : "Not yet"}
            testId="dashboard-electrolytes-badge"
            ariaLabel={summary.electrolytesTaken ? "Electrolytes taken" : "Electrolytes not taken"}
          />
          <RecapTile icon="tile-symptoms" label={DASHBOARD_COPY["dashboard.metric.symptoms_count"]} value={summary.symptomsCount} testId="dashboard-symptoms-count" />
        </div>
      </section>

      <QuickLogMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </main>
  );
}

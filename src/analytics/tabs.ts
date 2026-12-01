/**
 * Analytics tab chips (Figma order). Labels from copy deck keys analytics.tab.*.
 */

export type AnalyticsTabId =
  | "medication"
  | "cardiovascular"
  | "recovery"
  | "electrolytes";

export type AnalyticsTab = {
  id: AnalyticsTabId;
  label: string;
  labelKey: `analytics.tab.${AnalyticsTabId}`;
};

const TABS: readonly AnalyticsTab[] = [
  // Cardiovascular leads (and opens by default) — most-viewed charts.
  {
    id: "cardiovascular",
    label: "Cardiovascular",
    labelKey: "analytics.tab.cardiovascular",
  },
  {
    id: "medication",
    label: "Medication",
    labelKey: "analytics.tab.medication",
  },
  {
    id: "recovery",
    label: "Recovery",
    labelKey: "analytics.tab.recovery",
  },
  {
    id: "electrolytes",
    label: "Electrolytes",
    labelKey: "analytics.tab.electrolytes",
  },
] as const;

export function getAnalyticsTabs(): AnalyticsTab[] {
  return [...TABS];
}

export function getDefaultAnalyticsTab(): AnalyticsTabId {
  return "cardiovascular";
}

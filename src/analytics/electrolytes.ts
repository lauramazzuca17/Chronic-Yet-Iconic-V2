/**
 * Electrolytes tab — With / Without comparison cards (REQ-20 / Figma 62967:5991).
 */

import { listImportedSamplesInWindow } from "../import/store";
import {
  calendarDateFromRecordedAt,
  listManualLogsForAccount,
  type BloodPressureLogEntry,
  type ElectrolyteLogEntry,
} from "../log/store";
import { shiftCalendarDate } from "./cardiovascular";

const COPY = {
  "analytics.electrolytes.title": "Electrolytes",
  "analytics.electrolytes.helper":
    "See how days with electrolytes compare to days without.",
  "analytics.electrolytes.with_title": "With Electrolytes",
  "analytics.electrolytes.with_helper":
    "Averages based on days you logged electrolytes",
  "analytics.electrolytes.without_title": "Without Electrolytes",
  "analytics.electrolytes.without_helper":
    "Averages based on days you didn’t log electrolytes",
  "analytics.electrolytes.metric.avg_hr": "Avg HR",
  "analytics.electrolytes.metric.avg_resting": "Avg Resting",
  "analytics.electrolytes.metric.avg_walking": "Avg Walking",
  "analytics.electrolytes.metric.avg_bp": "Avg BP",
  "analytics.electrolytes.unit.bpm": "bpm",
  "analytics.electrolytes.empty":
    "Log electrolytes to unlock this comparison.",
} as const;

export type ElectrolytesSection = {
  title: string;
  helper: string;
  withTitle: string;
  withHelper: string;
  withoutTitle: string;
  withoutHelper: string;
  metricAvgHr: string;
  metricAvgResting: string;
  metricAvgWalking: string;
  metricAvgBp: string;
  unitBpm: string;
  empty: string;
};

export type ElectrolytesCohortCard = {
  avgHr: number | null;
  avgResting: number | null;
  avgWalking: number | null;
  /** `sys/dia` from mean systolic / mean diastolic; null if no BP samples. */
  avgBp: string | null;
};

export type ElectrolytesComparison = {
  accountId: string;
  windowStart: string;
  windowEnd: string;
  withDays: string[];
  withoutDays: string[];
  withCard: ElectrolytesCohortCard;
  withoutCard: ElectrolytesCohortCard;
};

export function getElectrolytesSection(): ElectrolytesSection {
  return {
    title: COPY["analytics.electrolytes.title"],
    helper: COPY["analytics.electrolytes.helper"],
    withTitle: COPY["analytics.electrolytes.with_title"],
    withHelper: COPY["analytics.electrolytes.with_helper"],
    withoutTitle: COPY["analytics.electrolytes.without_title"],
    withoutHelper: COPY["analytics.electrolytes.without_helper"],
    metricAvgHr: COPY["analytics.electrolytes.metric.avg_hr"],
    metricAvgResting: COPY["analytics.electrolytes.metric.avg_resting"],
    metricAvgWalking: COPY["analytics.electrolytes.metric.avg_walking"],
    metricAvgBp: COPY["analytics.electrolytes.metric.avg_bp"],
    unitBpm: COPY["analytics.electrolytes.unit.bpm"],
    empty: COPY["analytics.electrolytes.empty"],
  };
}

function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function daysInWindow(start: string, end: string): string[] {
  const days: string[] = [];
  let cursor = start;
  while (cursor <= end) {
    days.push(cursor);
    cursor = shiftCalendarDate(cursor, 1);
  }
  return days;
}

function roundAvg(n: number): number {
  return Math.round(n);
}

async function cohortCard(
  accountId: string,
  cohortDays: Set<string>
): Promise<ElectrolytesCohortCard> {
  const logs = await listManualLogsForAccount(accountId);
  const bpLogs = logs.filter(
    (e): e is BloodPressureLogEntry =>
      e.type === "blood_pressure" &&
      cohortDays.has(calendarDateFromRecordedAt(e.recordedAt))
  );

  // One windowed query for all three imported metrics (was three full loads).
  const sortedDays = [...cohortDays].sort();
  const cohortSamples =
    sortedDays.length === 0
      ? []
      : (
          await listImportedSamplesInWindow(
            accountId,
            ["heart_rate", "resting_heart_rate", "walking_heart_rate_average"],
            sortedDays[0],
            sortedDays[sortedDays.length - 1]
          )
        ).filter((s) => cohortDays.has(calendarDateFromRecordedAt(s.recordedAt)));
  const valuesFor = (metricKey: string) =>
    cohortSamples.filter((s) => s.metricKey === metricKey).map((s) => s.value);

  const hrValues = [
    ...bpLogs.map((e) => e.heartRate),
    ...valuesFor("heart_rate"),
  ];

  const resting = valuesFor("resting_heart_rate");

  const walking = valuesFor("walking_heart_rate_average");

  const avgSys = mean(bpLogs.map((e) => e.systolic));
  const avgDia = mean(bpLogs.map((e) => e.diastolic));
  const avgHr = mean(hrValues);
  const avgResting = mean(resting);
  const avgWalking = mean(walking);

  return {
    avgHr: avgHr === null ? null : roundAvg(avgHr),
    avgResting: avgResting === null ? null : roundAvg(avgResting),
    avgWalking: avgWalking === null ? null : roundAvg(avgWalking),
    avgBp:
      avgSys === null || avgDia === null
        ? null
        : `${roundAvg(avgSys)}/${roundAvg(avgDia)}`,
  };
}

/**
 * Comparison from first electrolytes=yes day through `asOf`.
 * Null when the account has never logged electrolytes yes.
 */
export async function buildElectrolytesComparison(input: {
  accountId: string;
  asOf: string;
}): Promise<ElectrolytesComparison | null> {
  const electrolytes = (await listManualLogsForAccount(input.accountId)).filter(
    (e): e is ElectrolyteLogEntry => e.type === "electrolyte"
  );
  if (electrolytes.length === 0) return null;

  const withDaySet = new Set(electrolytes.map((e) => e.calendarDate));
  const windowStart = [...withDaySet].sort()[0];
  const windowEnd = input.asOf;
  if (windowStart > windowEnd) return null;

  const allDays = daysInWindow(windowStart, windowEnd);
  const withDays = allDays.filter((d) => withDaySet.has(d));
  const withoutDays = allDays.filter((d) => !withDaySet.has(d));

  const [withCard, withoutCard] = await Promise.all([
    cohortCard(input.accountId, new Set(withDays)),
    cohortCard(input.accountId, new Set(withoutDays)),
  ]);

  return {
    accountId: input.accountId,
    windowStart,
    windowEnd,
    withDays,
    withoutDays,
    withCard,
    withoutCard,
  };
}

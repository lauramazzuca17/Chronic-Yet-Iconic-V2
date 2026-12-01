import { requireSession } from "@/auth/current-session";
import { LogScreen } from "@/log/LogScreen";
import { listTodayEntries, waterTotalOzForDate } from "@/log/store";
import {
  calendarDateInNewYork,
  datetimeLocalNowInNewYork,
} from "@/log/timezone";

import { getManualLogTypes, type ManualLogType } from "@/log/types";

export default async function LogPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const requested = Array.isArray(type) ? type[0] : type;
  const initialType = getManualLogTypes().find((t) => t === requested) as
    | ManualLogType
    | undefined;
  const session = await requireSession();
  const day = calendarDateInNewYork();
  const entries = await listTodayEntries(session.accountId, day);
  const waterTotalOz = await waterTotalOzForDate(session.accountId, day);
  const electrolyteBlocked = entries.some((e) => e.type === "electrolyte");

  return (
    <LogScreen
      entries={entries}
      waterTotalOz={waterTotalOz}
      electrolyteBlocked={electrolyteBlocked}
      initialRecordedAt={datetimeLocalNowInNewYork()}
      initialType={initialType}
    />
  );
}

import { requireSession } from "@/auth/current-session";
import { DashboardScreen } from "@/dashboard/DashboardScreen";
import { getTodayDashboardSummary } from "@/dashboard/summary";
import { calendarDateInNewYork } from "@/log/timezone";

/** Greeting by the canonical America/New_York hour. */
function greetingForNow(): string {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: "America/New_York",
    }).format(new Date())
  );
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default async function DashboardPage() {
  const session = await requireSession();
  const day = calendarDateInNewYork();
  const summary = await getTodayDashboardSummary(session.accountId, day);

  return (
    <DashboardScreen
      summary={summary}
      username={session.username}
      greeting={greetingForNow()}
    />
  );
}

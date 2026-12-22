import type { AdminDailyPoint } from "@/lib/analytics/stats";

export type TrendDirection = "up" | "down" | "flat";

export type Trend = {
  percent: number | null;
  signedPercent: number | null;
  direction: TrendDirection;
};

export function percentChange(current: number, previous: number): Trend {
  if (previous === 0) {
    if (current === 0) {
      return { percent: null, signedPercent: null, direction: "flat" };
    }
    return { percent: 100, signedPercent: 100, direction: "up" };
  }

  const signedPercent = Math.round(((current - previous) / previous) * 100);
  const direction: TrendDirection =
    signedPercent > 0 ? "up" : signedPercent < 0 ? "down" : "flat";

  return {
    percent: Math.abs(signedPercent),
    signedPercent,
    direction,
  };
}

export function sumDaily(
  points: AdminDailyPoint[],
  key: Exclude<keyof AdminDailyPoint, "day">,
) {
  return points.reduce((total, point) => total + point[key], 0);
}

export function splitDailyPeriod(points: AdminDailyPoint[]) {
  const mid = Math.floor(points.length / 2);
  return {
    previous: points.slice(0, mid),
    current: points.slice(mid),
  };
}

export function dailyMetricTrend(
  points: AdminDailyPoint[],
  key: Exclude<keyof AdminDailyPoint, "day">,
) {
  const { previous, current } = splitDailyPeriod(points);
  return percentChange(sumDaily(current, key), sumDaily(previous, key));
}

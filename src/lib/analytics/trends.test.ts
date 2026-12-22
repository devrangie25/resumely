import { describe, expect, it } from "vitest";

import type { AdminDailyPoint } from "@/lib/analytics/stats";
import {
  dailyMetricTrend,
  percentChange,
  splitDailyPeriod,
  sumDaily,
} from "@/lib/analytics/trends";

describe("percentChange", () => {
  it("returns a rounded positive change", () => {
    expect(percentChange(15, 10)).toEqual({
      percent: 50,
      signedPercent: 50,
      direction: "up",
    });
  });

  it("returns a rounded negative change", () => {
    expect(percentChange(8, 10)).toEqual({
      percent: 20,
      signedPercent: -20,
      direction: "down",
    });
  });

  it("returns a dash-ready empty trend when both periods are zero", () => {
    expect(percentChange(0, 0)).toEqual({
      percent: null,
      signedPercent: null,
      direction: "flat",
    });
  });

  it("treats growth from zero as 100 percent", () => {
    expect(percentChange(4, 0)).toEqual({
      percent: 100,
      signedPercent: 100,
      direction: "up",
    });
  });
});

describe("dailyMetricTrend", () => {
  const daily: AdminDailyPoint[] = [
    { day: "2026-01-01", downloads: 1, emails_sent: 0, created: 2, duplicated: 0, deleted: 3 },
    { day: "2026-01-02", downloads: 1, emails_sent: 0, created: 2, duplicated: 0, deleted: 3 },
    { day: "2026-01-03", downloads: 2, emails_sent: 1, created: 4, duplicated: 1, deleted: 1 },
    { day: "2026-01-04", downloads: 2, emails_sent: 1, created: 4, duplicated: 1, deleted: 1 },
  ];

  it("splits the series in half", () => {
    const { previous, current } = splitDailyPeriod(daily);
    expect(previous).toHaveLength(2);
    expect(current).toHaveLength(2);
    expect(sumDaily(previous, "downloads")).toBe(2);
    expect(sumDaily(current, "downloads")).toBe(4);
  });

  it("compares the latest half against the earlier half", () => {
    expect(dailyMetricTrend(daily, "downloads")).toMatchObject({
      signedPercent: 100,
      direction: "up",
    });
    expect(dailyMetricTrend(daily, "deleted")).toMatchObject({
      signedPercent: -67,
      direction: "down",
    });
  });
});

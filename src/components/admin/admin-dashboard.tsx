"use client";

import { format, parseISO } from "date-fns";
import {
  ArrowDownRight,
  ArrowUpRight,
  Copy,
  Download,
  FileText,
  Mail,
  PlusCircle,
  Trash2,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { getInitials } from "@/lib/admin/initials";
import type { AdminDashboardData } from "@/lib/analytics/stats";
import { dailyMetricTrend, type Trend } from "@/lib/analytics/trends";
import { cn } from "@/lib/utils";

const chartConfig = {
  created: { label: "Created", color: "var(--created)" },
  downloads: { label: "Downloads", color: "var(--downloads)" },
  emails_sent: { label: "Emails sent", color: "var(--info)" },
} satisfies ChartConfig;

function formatDay(value: string) {
  try {
    return format(parseISO(value), "MMM d");
  } catch {
    return value;
  }
}

function TrendBadge({ trend }: { trend: Trend }) {
  if (trend.percent === null || trend.direction === "flat") {
    return <span className="text-xs text-muted-foreground">—</span>;
  }

  const up = trend.direction === "up";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-medium",
        up ? "text-success" : "text-danger",
      )}
    >
      {up ? (
        <ArrowUpRight className="size-3.5" aria-hidden />
      ) : (
        <ArrowDownRight className="size-3.5" aria-hidden />
      )}
      {up ? "+" : ""}
      {trend.signedPercent}%
    </span>
  );
}

function MetricCard({
  id,
  label,
  value,
  icon: Icon,
  iconClass,
  surfaceClass,
  trend,
}: {
  id?: string;
  label: string;
  value: number;
  icon: typeof Users;
  iconClass: string;
  surfaceClass?: string;
  trend: Trend;
}) {
  return (
    <Card id={id} size="sm" className={cn("scroll-mt-24", surfaceClass)}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full",
              iconClass,
            )}
          >
            <Icon className="size-4" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <CardDescription>{label}</CardDescription>
            <div className="mt-0.5 flex items-end justify-between gap-2">
              <CardTitle className="font-heading text-2xl tabular-nums">
                {value.toLocaleString()}
              </CardTitle>
              <TrendBadge trend={trend} />
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}

export function AdminDashboard({ data }: { data: AdminDashboardData }) {
  const { overview, daily, users } = data;
  const createdTrend = dailyMetricTrend(daily, "created");
  const downloadsTrend = dailyMetricTrend(daily, "downloads");
  const emailsTrend = dailyMetricTrend(daily, "emails_sent");
  const duplicatedTrend = dailyMetricTrend(daily, "duplicated");
  const deletedTrend = dailyMetricTrend(daily, "deleted");
  const emptyTrend: Trend = {
    percent: null,
    signedPercent: null,
    direction: "flat",
  };

  const summary = [
    {
      label: "Downloads",
      detail: downloadsTrend.direction === "down" ? "decreased" : "increased",
      trend: downloadsTrend,
      className: "text-downloads",
    },
    {
      label: "Resumes created",
      detail: createdTrend.direction === "down" ? "decreased" : "increased",
      trend: createdTrend,
      className: "text-created",
    },
    {
      label: "Deletions",
      detail: deletedTrend.direction === "down" ? "decreased" : "increased",
      trend: deletedTrend,
      className: "text-deleted",
    },
  ];

  const recentUsers = users.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Registered users"
          value={overview.users}
          icon={Users}
          iconClass="bg-users-bg text-users"
          trend={emptyTrend}
        />
        <MetricCard
          id="resumes"
          label="Resumes"
          value={overview.resumes}
          icon={FileText}
          iconClass="bg-resumes-bg text-resumes"
          trend={emptyTrend}
        />
        <MetricCard
          id="downloads"
          label="Downloads"
          value={overview.downloads}
          icon={Download}
          iconClass="bg-downloads-bg text-downloads"
          trend={downloadsTrend}
        />
        <MetricCard
          id="emails"
          label="Emails sent"
          value={overview.emails_sent}
          icon={Mail}
          iconClass="bg-emails-bg text-emails"
          trend={emailsTrend}
        />
        <MetricCard
          label="Created"
          value={overview.created}
          icon={PlusCircle}
          iconClass="bg-created-bg text-created"
          surfaceClass="bg-created-bg/60"
          trend={createdTrend}
        />
        <MetricCard
          label="Duplicated"
          value={overview.duplicated}
          icon={Copy}
          iconClass="bg-duplicated-bg text-duplicated"
          surfaceClass="bg-duplicated-bg/60"
          trend={duplicatedTrend}
        />
        <MetricCard
          label="Deleted"
          value={overview.deleted}
          icon={Trash2}
          iconClass="bg-deleted-bg text-deleted"
          surfaceClass="bg-deleted-bg/60"
          trend={deletedTrend}
        />
      </div>

      <div
        id="activity"
        className="grid scroll-mt-24 gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]"
      >
        <Card>
          <CardHeader>
            <CardTitle>Activity Overview</CardTitle>
            <CardDescription>
              Downloads, emails sent, and new resumes created.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {daily.length ? (
              <ChartContainer config={chartConfig} className="aspect-auto h-64 sm:h-72">
                <AreaChart data={daily} accessibilityLayer>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    minTickGap={24}
                    tickFormatter={formatDay}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={28}
                    allowDecimals={false}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        labelFormatter={(value) => formatDay(String(value ?? ""))}
                      />
                    }
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Area
                    type="monotone"
                    dataKey="created"
                    stroke="var(--color-created)"
                    fill="var(--color-created)"
                    fillOpacity={0.18}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="downloads"
                    stroke="var(--color-downloads)"
                    fill="var(--color-downloads)"
                    fillOpacity={0.16}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="emails_sent"
                    stroke="var(--color-emails_sent)"
                    fill="var(--color-emails_sent)"
                    fillOpacity={0.12}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            ) : (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No activity in the last 30 days.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity Summary</CardTitle>
            <CardDescription>Compared with the prior 15 days.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {summary.map((item) => {
              const Icon =
                item.trend.direction === "down" ? ArrowDownRight : ArrowUpRight;
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted",
                      item.className,
                    )}
                  >
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className={cn("text-sm font-semibold tabular-nums", item.className)}>
                      {item.trend.percent === null
                        ? "—"
                        : `${item.trend.direction === "down" ? "" : "+"}${item.trend.signedPercent}%`}
                    </p>
                    <p className="text-sm text-foreground">
                      {item.label} {item.trend.percent === null ? "" : item.detail}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      vs. previous 15 days
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest accounts to join the platform.</CardDescription>
          </div>
          <Link
            href="/admin/users"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            View All →
          </Link>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {recentUsers.length ? (
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="pb-3 font-medium">Activity</th>
                  <th className="pb-3 font-medium">Details</th>
                  <th className="pb-3 font-medium">User</th>
                  <th className="pb-3 font-medium">Date & Time</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user) => (
                  <tr key={user.id} className="border-b last:border-0">
                    <td className="py-3">
                      <span className="inline-flex items-center gap-2 font-medium">
                        <span className="flex size-8 items-center justify-center rounded-md bg-users-bg text-users">
                          <Users className="size-3.5" aria-hidden />
                        </span>
                        User registered
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground">
                      {user.full_name || "New account"}
                    </td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-2">
                        <Avatar size="sm" className="bg-primary-50">
                          <AvatarFallback className="bg-primary-50 text-[10px] font-medium text-primary">
                            {getInitials(user.full_name, user.email)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="truncate text-muted-foreground">
                          {user.email}
                        </span>
                      </span>
                    </td>
                    <td className="py-3 whitespace-nowrap text-muted-foreground">
                      {user.created_at
                        ? format(parseISO(user.created_at), "MMM d, yyyy · h:mm a")
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No recent account activity.
            </p>
          )}
        </CardContent>
      </Card>

    </div>
  );
}

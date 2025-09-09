"use client";

import { IconBattery, IconCar, IconShieldCheck } from "@tabler/icons-react";
import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  generateEVChartData,
  generateTimeSeriesData,
} from "@/lib/chart-data-generator";

export const description = "Electric Vehicle Analytics Dashboard";

const COLORS = [
  "#3b82f6", // Blue
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#8b5cf6", // Violet
  "#06b6d4", // Cyan
  "#84cc16", // Lime
  "#f97316", // Orange
  "#ec4899", // Pink
  "#6366f1", // Indigo
];

const chartConfig = {
  vehicles: {
    label: "Vehicles",
    color: "hsl(var(--primary))",
  },
  cumulative: {
    label: "Cumulative",
    color: "hsl(var(--primary))",
  },
  count: {
    label: "Count",
    color: "hsl(var(--primary))",
  },
  make: {
    label: "Make",
    color: "hsl(var(--primary))",
  },
};

export function ChartAreaInteractive({ data = [] }) {
  const isMobile = useIsMobile();
  const [chartType, setChartType] = React.useState("timeSeries");

  React.useEffect(() => {
    if (isMobile) {
      setChartType("makeDistribution");
    }
  }, [isMobile]);

  // Add error handling and data validation
  const isValidData = data && Array.isArray(data) && data.length > 0;

  const chartData = isValidData
    ? generateEVChartData(data)
    : {
        rangeDistribution: [],
        makeDistribution: [],
        eligibilityTrend: [],
        locationDistribution: [],
      };

  const timeSeriesData = isValidData ? generateTimeSeriesData(data) : [];

  const renderChart = () => {
    // Show empty state if no data
    if (
      !isValidData ||
      (chartType === "timeSeries" && timeSeriesData.length === 0)
    ) {
      return (
        <div className="flex items-center justify-center h-[300px] w-full">
          <div className="text-center">
            <div className="text-muted-foreground text-sm mb-2">
              No data available
            </div>
            <div className="text-xs text-muted-foreground">
              Please check your data source
            </div>
          </div>
        </div>
      );
    }

    switch (chartType) {
      case "timeSeries":
        return (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[300px] w-full">
            <AreaChart data={timeSeriesData}>
              <defs>
                <linearGradient id="fillVehicles" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="hsl(var(--primary))"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(var(--primary))"
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return date.getFullYear().toString();
                }}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) => {
                      return `Year: ${new Date(value).getFullYear()}`;
                    }}
                    indicator="dot"
                    formatter={(value, name) => [
                      `${value} vehicles`,
                      name === "vehicles"
                        ? "Vehicles Registered"
                        : "Cumulative Total",
                    ]}
                  />
                }
              />
              <Area
                dataKey="vehicles"
                type="natural"
                fill="url(#fillVehicles)"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        );

      case "makeDistribution":
        if (
          !chartData.makeDistribution ||
          chartData.makeDistribution.length === 0
        ) {
          return (
            <div className="flex items-center justify-center h-[300px] w-full">
              <div className="text-center">
                <div className="text-muted-foreground text-sm mb-2">
                  No make data available
                </div>
                <div className="text-xs text-muted-foreground">
                  Please check your data source
                </div>
              </div>
            </div>
          );
        }
        return (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[300px] w-full">
            <BarChart data={chartData.makeDistribution}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="make"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) =>
                  value.length > 8 ? value.substring(0, 8) + "..." : value
                }
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="dashed"
                    formatter={(value, name) => [
                      `${value} vehicles`,
                      "Number of Vehicles",
                    ]}
                    labelFormatter={(value) => `${value} - Vehicle Make`}
                  />
                }
              />
              <Bar
                dataKey="count"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        );

      case "eligibilityTrend":
        if (
          !chartData.eligibilityTrend ||
          chartData.eligibilityTrend.length === 0
        ) {
          return (
            <div className="flex items-center justify-center h-[300px] w-full">
              <div className="text-center">
                <div className="text-muted-foreground text-sm mb-2">
                  No eligibility data available
                </div>
                <div className="text-xs text-muted-foreground">
                  Please check your data source
                </div>
              </div>
            </div>
          );
        }
        return (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[300px] w-full">
            <PieChart>
              <Pie
                data={chartData.eligibilityTrend}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="count">
                {chartData.eligibilityTrend.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name, props) => [
                      `${value} vehicles (${props.payload.percentage}%)`,
                      `CAFV Eligibility: ${props.payload.category}`,
                    ]}
                    labelFormatter={() =>
                      "Clean Alternative Fuel Vehicle Eligibility"
                    }
                  />
                }
              />
            </PieChart>
          </ChartContainer>
        );

      case "rangeDistribution":
        if (
          !chartData.rangeDistribution ||
          chartData.rangeDistribution.length === 0
        ) {
          return (
            <div className="flex items-center justify-center h-[300px] w-full">
              <div className="text-center">
                <div className="text-muted-foreground text-sm mb-2">
                  No range data available
                </div>
                <div className="text-xs text-muted-foreground">
                  Please check your data source
                </div>
              </div>
            </div>
          );
        }
        return (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[300px] w-full">
            <BarChart data={chartData.rangeDistribution}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="range"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="dashed"
                    formatter={(value, name, props) => [
                      `${value} vehicles (${props.payload.percentage}%)`,
                      `Electric Range: ${props.payload.range} miles`,
                    ]}
                    labelFormatter={() => "Electric Vehicle Range Distribution"}
                  />
                }
              />
              <Bar
                dataKey="count"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
      {/* Main Chart */}
      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/20 dark:from-slate-950/20 dark:via-blue-900/10 dark:to-indigo-950/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <IconBattery className="size-4 text-blue-600 dark:text-blue-400" />
            </div>
            <CardTitle className="text-lg font-semibold text-blue-900 dark:text-blue-100">
              {chartType === "timeSeries" &&
                "Electric Vehicle Registration Timeline"}
              {chartType === "makeDistribution" &&
                "Top Electric Vehicle Manufacturers"}
              {chartType === "eligibilityTrend" &&
                "CAFV Eligibility Status Distribution"}
              {chartType === "rangeDistribution" &&
                "Electric Vehicle Range Distribution"}
            </CardTitle>
          </div>
          <CardDescription className="text-blue-700 dark:text-blue-300">
            {chartType === "timeSeries" &&
              "Number of electric vehicles registered by model year"}
            {chartType === "makeDistribution" &&
              "Most popular electric vehicle manufacturers by vehicle count"}
            {chartType === "eligibilityTrend" &&
              "Breakdown of Clean Alternative Fuel Vehicle (CAFV) eligibility status"}
            {chartType === "rangeDistribution" &&
              "Distribution of electric vehicle driving ranges in miles"}
          </CardDescription>
          <CardAction>
            <ToggleGroup
              type="single"
              value={chartType}
              onValueChange={setChartType}
              variant="outline"
              className="hidden *:data-[slot=toggle-group-item]:!px-3 *:data-[slot=toggle-group-item]:!text-xs @[767px]/card:flex">
              <ToggleGroupItem value="timeSeries">Timeline</ToggleGroupItem>
              <ToggleGroupItem value="makeDistribution">Makes</ToggleGroupItem>
              <ToggleGroupItem value="eligibilityTrend">
                Eligibility
              </ToggleGroupItem>
              <ToggleGroupItem value="rangeDistribution">Range</ToggleGroupItem>
            </ToggleGroup>
            <Select value={chartType} onValueChange={setChartType}>
              <SelectTrigger
                className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
                size="sm"
                aria-label="Select chart type">
                <SelectValue placeholder="Select chart" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="timeSeries" className="rounded-lg">
                  Timeline
                </SelectItem>
                <SelectItem value="makeDistribution" className="rounded-lg">
                  Makes
                </SelectItem>
                <SelectItem value="eligibilityTrend" className="rounded-lg">
                  Eligibility
                </SelectItem>
                <SelectItem value="rangeDistribution" className="rounded-lg">
                  Range
                </SelectItem>
              </SelectContent>
            </Select>
          </CardAction>
        </CardHeader>
        <CardContent className="relative px-2 pt-4 sm:px-6 sm:pt-6">
          <div className="min-h-[300px] flex items-center justify-center">
            {renderChart()}
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:gap-4">
        <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-green-50 via-emerald-50/30 to-teal-100/20 dark:from-green-950/20 dark:via-emerald-900/10 dark:to-teal-950/20 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <CardHeader className="relative">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                <IconShieldCheck className="size-4 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle className="text-lg font-semibold text-green-900 dark:text-green-100">
                CAFV Eligibility Status
              </CardTitle>
            </div>
            <CardDescription className="text-green-700 dark:text-green-300">
              Clean Alternative Fuel Vehicle (CAFV) eligibility status breakdown
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="space-y-3">
              {chartData.eligibilityTrend &&
              chartData.eligibilityTrend.length > 0 ? (
                chartData.eligibilityTrend.map((item, index) => (
                  <div
                    key={item.category}
                    className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: COLORS[index % COLORS.length],
                        }}
                      />
                      <span className="text-sm font-medium text-green-800 dark:text-green-200">
                        {item.category}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-green-900 dark:text-green-100">
                      {item.count} ({item.percentage}%)
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4">
                  <div className="text-muted-foreground text-sm">
                    No eligibility data available
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-purple-50 via-violet-50/30 to-fuchsia-100/20 dark:from-purple-950/20 dark:via-violet-900/10 dark:to-fuchsia-950/20 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <CardHeader className="relative">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <IconCar className="size-4 text-purple-600 dark:text-purple-400" />
              </div>
              <CardTitle className="text-lg font-semibold text-purple-900 dark:text-purple-100">
                Top Vehicle Makes
              </CardTitle>
            </div>
            <CardDescription className="text-purple-700 dark:text-purple-300">
              Most popular electric vehicle manufacturers by count
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="space-y-3">
              {chartData.makeDistribution &&
              chartData.makeDistribution.length > 0 ? (
                chartData.makeDistribution.slice(0, 3).map((item, index) => (
                  <div
                    key={item.make}
                    className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: COLORS[index % COLORS.length],
                        }}
                      />
                      <span className="text-sm font-medium text-purple-800 dark:text-purple-200">
                        {item.make}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-purple-900 dark:text-purple-100">
                      {item.count} ({item.percentage}%)
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4">
                  <div className="text-muted-foreground text-sm">
                    No make data available
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

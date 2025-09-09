import {
  IconBattery,
  IconBolt,
  IconCar,
  IconMapPin,
  IconShieldCheck,
  IconSparkles,
  IconTrendingDown,
  IconTrendingUp,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  calculateEVStatistics,
  formatCurrency,
  formatNumber,
} from "@/lib/ev-statistics";

export function SectionCards({ data = [] }) {
  const stats = calculateEVStatistics(data);
  return (
    <div className="grid grid-cols-1 gap-6 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {/* Total Electric Vehicles Card */}
      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-blue-50 via-blue-50/50 to-indigo-100/30 dark:from-blue-950/20 dark:via-blue-900/10 dark:to-indigo-950/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
          <IconCar className="size-8 text-blue-600 dark:text-blue-400" />
        </div> */}
        <CardHeader className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <IconCar className="size-4 text-blue-600 dark:text-blue-400" />
            </div>
            <CardDescription className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Total Electric Vehicles
            </CardDescription>
          </div>
          <CardTitle className="text-3xl font-bold tabular-nums text-blue-900 dark:text-blue-100 @[250px]/card:text-4xl">
            {formatNumber(stats.totalVehicles)}
          </CardTitle>
          <CardAction>
            <Badge
              variant="secondary"
              className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-700"
            >
              <IconSparkles className="size-3 mr-1" />
              {stats.topMake}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="relative flex-col items-start gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium text-blue-800 dark:text-blue-200">
            <IconCar className="size-4" />
            Top make: {stats.topMake}
          </div>
          <div className="text-blue-600/70 dark:text-blue-400/70">
            Electric vehicles in database
          </div>
        </CardFooter>
      </Card>
      {/* CAFV Eligible Vehicles Card */}
      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-green-50 via-emerald-50/50 to-teal-100/30 dark:from-green-950/20 dark:via-emerald-900/10 dark:to-teal-950/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
          <IconShieldCheck className="size-8 text-green-600 dark:text-green-400" />
        </div> */}
        <CardHeader className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
              <IconShieldCheck className="size-4 text-green-600 dark:text-green-400" />
            </div>
            <CardDescription className="text-sm font-medium text-green-700 dark:text-green-300">
              CAFV Eligible Vehicles
            </CardDescription>
          </div>
          <CardTitle className="text-3xl font-bold tabular-nums text-green-900 dark:text-green-100 @[250px]/card:text-4xl">
            {formatNumber(stats.eligibleVehicles)}
          </CardTitle>
          <CardAction>
            <Badge
              variant="secondary"
              className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-700"
            >
              <IconBolt className="size-3 mr-1" />
              {stats.eligiblePercentage}%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="relative flex-col items-start gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium text-green-800 dark:text-green-200">
            <IconShieldCheck className="size-4" />
            {stats.eligiblePercentage}% eligible
          </div>
          <div className="text-green-600/70 dark:text-green-400/70">
            Clean Alternative Fuel Vehicle eligible
          </div>
        </CardFooter>
      </Card>
      {/* Average Electric Range Card */}
      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-purple-50 via-violet-50/50 to-fuchsia-100/30 dark:from-purple-950/20 dark:via-violet-900/10 dark:to-fuchsia-950/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
          <IconBattery className="size-8 text-purple-600 dark:text-purple-400" />
        </div> */}
        <CardHeader className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <IconBattery className="size-4 text-purple-600 dark:text-purple-400" />
            </div>
            <CardDescription className="text-sm font-medium text-purple-700 dark:text-purple-300">
              Average Electric Range
            </CardDescription>
          </div>
          <CardTitle className="text-3xl font-bold tabular-nums text-purple-900 dark:text-purple-100 @[250px]/card:text-4xl">
            {formatNumber(stats.averageRange)} mi
          </CardTitle>
          <CardAction>
            <Badge
              variant="secondary"
              className={`${
                stats.rangeTrend === "up"
                  ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-700"
                  : stats.rangeTrend === "down"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-700"
                    : "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-700"
              }`}
            >
              <IconBattery className="size-3 mr-1" />
              {stats.rangeTrend === "up" ? (
                <IconTrendingUp className="size-3" />
              ) : stats.rangeTrend === "down" ? (
                <IconTrendingDown className="size-3" />
              ) : (
                <IconTrendingUp className="size-3" />
              )}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="relative flex-col items-start gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium text-purple-800 dark:text-purple-200">
            <IconBattery className="size-4" />
            {stats.rangeTrend === "up"
              ? "Above average range"
              : stats.rangeTrend === "down"
                ? "Below average range"
                : "Average range"}
          </div>
          <div className="text-purple-600/70 dark:text-purple-400/70">
            Miles per charge
          </div>
        </CardFooter>
      </Card>
      {/* Total Fleet Value Card */}
      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-amber-50 via-orange-50/50 to-yellow-100/30 dark:from-amber-950/20 dark:via-orange-900/10 dark:to-yellow-950/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
          <IconMapPin className="size-8 text-amber-600 dark:text-amber-400" />
        </div> */}
        <CardHeader className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <IconMapPin className="size-4 text-amber-600 dark:text-amber-400" />
            </div>
            <CardDescription className="text-sm font-medium text-amber-700 dark:text-amber-300">
              Total Fleet Value
            </CardDescription>
          </div>
          <CardTitle className="text-3xl font-bold tabular-nums text-amber-900 dark:text-amber-100 @[250px]/card:text-4xl">
            {formatCurrency(stats.totalValue)}
          </CardTitle>
          <CardAction>
            <Badge
              variant="secondary"
              className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-700"
            >
              <IconSparkles className="size-3 mr-1" />
              Fleet
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="relative flex-col items-start gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium text-amber-800 dark:text-amber-200">
            <IconMapPin className="size-4" />
            Total MSRP value
          </div>
          <div className="text-amber-600/70 dark:text-amber-400/70">
            Combined vehicle value
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

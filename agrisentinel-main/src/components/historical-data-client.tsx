
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { CloudRain, Sun, Thermometer, Wind } from "lucide-react";
import { cropYieldData } from "@/data/crop-yield-data";
import { usePageTitle } from "@/hooks/use-page-title";
import { useEffect } from "react";

const chartData = cropYieldData;

const aggregateCropData = (data: typeof chartData) => {
  const cropTotals: { [key: string]: { totalYield: number; count: number } } =
    {};

  data.forEach((item) => {
    if (!cropTotals[item.Crop]) {
      cropTotals[item.Crop] = { totalYield: 0, count: 0 };
    }
    cropTotals[item.Crop].totalYield += item.Yield_tons_per_hectare;
    cropTotals[item.Crop].count += 1;
  });

  return Object.keys(cropTotals).map((crop) => ({
    crop,
    averageYield: (
      cropTotals[crop].totalYield / cropTotals[crop].count
    ).toFixed(2),
  }));
};

const aggregatedData = aggregateCropData(chartData);

const chartConfig = {
  averageYield: {
    label: "Avg. Yield (tons/hectare)",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

function WeatherSummary() {
  const weatherStats = [
    {
      title: "Avg. Temp (Last 90d)",
      value: "22°C",
      icon: <Thermometer className="size-6 text-muted-foreground" />,
    },
    {
      title: "Total Rainfall (Last 90d)",
      value: "150mm",
      icon: <CloudRain className="size-6 text-muted-foreground" />,
    },
    {
      title: "Avg. Wind Speed (Last 90d)",
      value: "12 km/h",
      icon: <Wind className="size-6 text-muted-foreground" />,
    },
    {
      title: "Extreme Heat Days (>32°C)",
      value: "5",
      icon: <Sun className="size-6 text-muted-foreground" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {weatherStats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function HistoricalDataClient() {
  const { setPageTitle } = usePageTitle();

  useEffect(() => {
    setPageTitle("Historical Data");
  }, [setPageTitle]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Historical Crop Yield</CardTitle>
          <CardDescription>
            Average yield by crop type based on historical data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <BarChart data={aggregatedData} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="crop"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Legend />
              <Bar
                dataKey="averageYield"
                fill="var(--color-averageYield)"
                radius={4}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Weather Report Summary</CardTitle>
          <CardDescription>
            Key weather metrics from the last 90 days.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WeatherSummary />
        </CardContent>
      </Card>
    </div>
  );
}

    
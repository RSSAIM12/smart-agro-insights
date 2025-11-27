"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { HistoricalDataPoint } from "@/lib/types";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, Legend } from "recharts";
import { format } from 'date-fns';

const chartConfig = {
  expectedYield: {
    label: "Yield (t/ha)",
    color: "hsl(var(--chart-1))",
  },
  temperature: {
    label: "Temp (°C)",
    color: "hsl(var(--chart-3))",
  },
  rainfall: {
      label: "Rain (mm)",
      color: "hsl(var(--chart-2))",
  }
} satisfies ChartConfig;


export const HistoricalChart = ({ data }: { data: HistoricalDataPoint[] }) => {
  const chartData = data.map(d => ({
    ...d,
    date: format(new Date(d.timestamp), 'MMM d'),
  }));

  return (
    <Card className="shadow-lg animate-in fade-in duration-500">
      <CardHeader>
        <CardTitle>Historical Trends</CardTitle>
        <CardDescription>A look at your field's performance over the last few entries.</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length > 1 ? (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                top: 20,
                right: 20,
                left: 10,
                bottom: 0,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 6)}
              />
              <YAxis
                yAxisId="left"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                stroke="hsl(var(--chart-1))"
              />
               <YAxis
                yAxisId="right"
                orientation="right"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                stroke="hsl(var(--chart-3))"
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent 
                    indicator="line" 
                    labelFormatter={(label, payload) => {
                        return payload[0]?.payload.date || label;
                    }}
                />}
              />
              <Legend />
              <Line
                yAxisId="left"
                dataKey="expectedYield"
                type="monotone"
                stroke="var(--color-expectedYield)"
                strokeWidth={2}
                dot={true}
              />
              <Line
                yAxisId="right"
                dataKey="temperature"
                type="monotone"
                stroke="var(--color-temperature)"
                strokeWidth={2}
                dot={true}
              />
              <Line
                yAxisId="right"
                dataKey="rainfall"
                type="monotone"
                stroke="var(--color-rainfall)"
                strokeWidth={2}
                dot={true}
                strokeDasharray="3 3"
              />
            </LineChart>
          </ChartContainer>
        ) : (
          <div className="flex h-[300px] w-full flex-col items-center justify-center rounded-lg border-2 border-dashed text-muted-foreground">
            <p className="font-medium">Not enough historical data.</p>
            <p className="text-sm">Submit more field data to see trends.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

"use client";

import { CartesianGrid, LabelList, Line, LineChart, XAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

interface InputProps<T> {
  chartConfig: ChartConfig;
  chartData: T[];
  xAxisDataKey: string;
  linedataKey: string;
}

function LineGraph<T>({ chartConfig, chartData, xAxisDataKey, linedataKey }: InputProps<T>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Line Chart - NFT Insights</CardTitle>
        <CardDescription>Previous Listing and Auction Records</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />

            <XAxis dataKey={xAxisDataKey} tickLine={false} axisLine={false} tickMargin={8} />

            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />

            <Line
              dataKey={linedataKey}
              type="natural"
              stroke={`var(--color-${linedataKey})`}
              strokeWidth={2}
              dot={{
                fill: `var(--color-${linedataKey})`,
              }}
              activeDot={{
                r: 6,
              }}
            >
              <LabelList position="top" offset={12} className="fill-foreground" fontSize={12} />
            </Line>
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default LineGraph;

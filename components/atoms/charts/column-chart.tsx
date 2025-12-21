"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
//
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/shadcn/ui/chart";
import { COLOR } from "@/constants/COLOR";

interface Props {
  title?: string;
  subtitle?: string;
  data?: Record<string, string | number>[];
  xAxisKey?: string;
  yAxisKey?: string;
  tooltipLabel?: string;
}

export const ColumnChart: React.FC<Props> = ({
  title,
  subtitle,
  data = [],
  xAxisKey = "label",
  yAxisKey = "value",
  tooltipLabel = "Value",
}) => {
  const chartConfig = {
    [yAxisKey]: {
      label: tooltipLabel,
      color: COLOR.contrast,
    },
  } satisfies ChartConfig;

  return (
    <Card className="flex flex-col shadow-none">
      {title || subtitle ? (
        <CardHeader>
          {title ? <CardTitle>{title}</CardTitle> : null}
          {subtitle ? <CardDescription>{subtitle}</CardDescription> : null}
        </CardHeader>
      ) : null}
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey={yAxisKey} fill={COLOR.contrast} radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

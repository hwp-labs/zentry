"use client";

import { useMemo } from "react";
import { Label, Pie, PieChart } from "recharts";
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

type ChartDataType = {
  label: string;
  value: number;
  fill: string;
};
interface Props {
  title?: string;
  subtitle?: string;
  data?: ChartDataType[];
  tooltipLabel?: string;
}

export const DonutChart: React.FC<Props> = ({
  title,
  subtitle,
  data = [],
  tooltipLabel = 'Total',
}) => {
  const total = useMemo(() => {
    return data.reduce((acc, curr) => acc + curr.value, 0);
  }, []);

  return (
    <Card className="flex flex-col gap-0 p-0 shadow-none">
      {title || subtitle ? (
        <CardHeader className="pt-4">
          {title ? <CardTitle>{title}</CardTitle> : null}
          {subtitle ? <CardDescription>{subtitle}</CardDescription> : null}
        </CardHeader>
      ) : null}
      <CardContent className="flex-1">
        <ChartContainer
          config={{} satisfies ChartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={70}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-medium"
                        >
                          {total.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          {tooltipLabel}
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

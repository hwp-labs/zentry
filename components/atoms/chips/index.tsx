"use client";

// DOCS: https://m3.material.io/components/chips/specs

import { ChevronDownIcon } from "lucide-react";
import { Badge } from "@/components/shadcn/ui/badge";

interface Props {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export const Chips: React.FC<Props> = ({
  label,
  active,
  onClick = () => undefined,
}) => {
  return (
    <Badge
      variant={active ? "secondary" : "outline"}
      className="h-[32px] gap-2 rounded-[8px] pl-3 transition-colors"
      onClick={onClick}
    >
      <p className="text-label-lg">{label}</p>
      <ChevronDownIcon size={18} />
    </Badge>
  );
};

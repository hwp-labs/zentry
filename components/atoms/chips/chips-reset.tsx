"use client";

import { FunnelXIcon } from "lucide-react";

interface Props {
  onReset?: () => void;
}

export const ChipsReset: React.FC<Props> = ({ onReset = () => undefined }) => {
  return (
    <div
      className="flex-center-center h-[32px] w-[32px] rounded-[8px] border px-2"
      onClick={onReset}
    >
      <FunnelXIcon size={20} className="text-destructive" />
    </div>
  );
};

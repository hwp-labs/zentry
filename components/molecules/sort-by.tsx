"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
//
import { Label } from "@/components/shadcn/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/shadcn/ui/radio-group";
import { Button } from "@/components/shadcn/ui/button";
import { Chips } from "../atoms/chips";
import { BottomSheet } from "../atoms/bottom-sheet";

interface Props {
  label?: string;
  name?: string;
  defaultValue?: string;
  data?: any[];
}

export const SortBy: React.FC<Props> = ({
  label = "Sort by",
  name = "sortBy",
  defaultValue = "name",
  data = [],
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  //
  const [open, setOpen] = useState(false);
  //
  const sortByQuery = searchParams.get(name);
  const active = Boolean(sortByQuery);
  //
  const toggleOpen = () => setOpen((prev) => !prev);
  const handleReset = () => toggleOpen();
  const handleApply = () => toggleOpen();

  return (
    <>
      <Chips label={label} active={open} onClick={toggleOpen} />
      <BottomSheet open={open} setOpen={setOpen}>
        <h1 className="text-md text-contrast mb-4">{label}</h1>
        <RadioGroup defaultValue={defaultValue} className="flex flex-col gap-0">
          {data.map(({ label, value }, i) => {
            const name = `item_${i + 1}`;
            return (
              <div key={value} className="flex items-center gap-4 _border border-red-50 h-[40px]">
                <RadioGroupItem id={name} value={value} />
                <Label htmlFor={name} className="text-lg font-normal">
                  {label}
                </Label>
              </div>
            );
          })}
        </RadioGroup>
        <div className="flex-center-between mt-4 gap-4 border-t pt-4">
          <Button variant={"outline"} onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1">
            Apply
          </Button>
        </div>
      </BottomSheet>
    </>
  );
};

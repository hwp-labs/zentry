"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
//
import { Label } from "@/components/shadcn/ui/label";
import { Checkbox } from "@/components/shadcn/ui/checkbox";
import { Button } from "@/components/shadcn/ui/button";
import { Chips } from "../atoms/chips";
import { BottomSheet } from "../atoms/bottom-sheet";
import { ScrollView } from "../atoms/scroll-view";

interface Props {
  label?: string;
  name?: string;
  defaultValues?: string[];
  data?: any[];
}

export const FilerBy: React.FC<Props> = ({
  label = "Filter by",
  name = "filterBy",
  defaultValues = [],
  data = [],
}) => {
  console.log("🚀 ~ FilerBy ~ data:", data);
  const router = useRouter();
  const searchParams = useSearchParams();
  //
  const [open, setOpen] = useState(false);
  //
  const filterByQuery = searchParams.get(name);
  const active = Boolean(filterByQuery);
  //
  const toggleOpen = () => setOpen((prev) => !prev);
  const handleReset = () => toggleOpen();
  const handleApply = () => toggleOpen();

  return (
    <>
      <Chips label={label} active={open} onClick={toggleOpen} />
      <BottomSheet open={open} setOpen={setOpen}>
        <ScrollView>
          <h1 className="text-md text-contrast mb-4">{label}</h1>
          <div className="flex flex-col gap-0">
            {data.map(({ label, value }, i) => {
              const name = `item_${i + 1}`;
              const checked = defaultValues.includes(value);
              return (
                <div
                  key={value}
                  className="flex-center-between h-[40px] gap-4 _border border-red-50"
                >
                  <Label htmlFor={name} className="text-lg font-normal">
                    {label}
                  </Label>
                  <Checkbox id={name} checked={checked} />
                </div>
              );
            })}
          </div>
        </ScrollView>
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

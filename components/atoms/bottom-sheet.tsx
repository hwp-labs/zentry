"use client";

import { Dispatch, PropsWithChildren, SetStateAction } from "react";
//
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/shadcn/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "@/components/shadcn/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";

interface Props extends PropsWithChildren {
  title?: string;
  open?: boolean;
  setOpen?: Dispatch<SetStateAction<boolean>>;
}

export const BottomSheet: React.FC<Props> = ({
  children,
  title,
  open,
  setOpen = () => undefined,
}) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogTitle className="sr-only">{title || "Dialog"}</DialogTitle>
          {children}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent>
        <DrawerTitle className="sr-only">{title || "Drawer"}</DrawerTitle>
        <section className="p-4 pt-5">{children}</section>
      </DrawerContent>
    </Drawer>
  );
};

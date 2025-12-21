import { ScrollArea } from "@/components/shadcn/ui/scroll-area";
import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  h?: number;
}

export const ScrollView: React.FC<Props> = ({ children, h = 320 }) => {
  return <ScrollArea style={{ height: h }}>{children}</ScrollArea>;
};

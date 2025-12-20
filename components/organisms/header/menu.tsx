import { PropsWithChildren } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftIcon,
  EllipsisVerticalIcon,
  LogInIcon,
  BugIcon,
  LogOutIcon,
  Settings2Icon,
  ShieldUserIcon,
  SettingsIcon,
  CircleUserIcon,
  ServerIcon,
  HouseIcon,
} from "lucide-react";
//
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "../../shadcn/ui/dropdown-menu";
import { PATH } from "@/constants/PATH";

interface Props extends PropsWithChildren {
  isAuth?: boolean;
}

export const HeaderMenu: React.FC<Props> = ({ isAuth }) => {
  const router = useRouter();
  const gotoHome = () => router.push(PATH.home);
  const gotoSettings = () => router.push(PATH.dashboard);
  const gotoLogin = () => router.push(PATH.login);
  //
  return (
    <>
      <DropdownMenuItem
        onClick={gotoHome}
        className="text-label-lg h-[40px] gap-2"
      >
        {/* <HouseIcon size={24} /> */}
        Home
      </DropdownMenuItem>
      <DropdownMenuItem
        onClick={gotoSettings}
        className="text-label-lg h-[40px] gap-2"
        disabled
      >
        {/* <SettingsIcon size={24} /> */}
        Settings
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        onClick={gotoLogin}
        className="text-label-lg h-[40px] gap-2"
      >
        {/* <LogInIcon size={24} /> */}
        {/* <LogOutIcon size={24} /> */}
        Sign {isAuth ? "out" : "in"}
      </DropdownMenuItem>
    </>
  );
};

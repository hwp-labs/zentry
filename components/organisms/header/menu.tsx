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
import { ADMIN_PATH, PATH } from "@/constants/PATH";

const menuItemStyles = "text-label-lg h-[40px] gap-2"

interface Props extends PropsWithChildren {
  isAuth?: boolean;
}

export const HeaderMenu: React.FC<Props> = ({ isAuth }) => {
  const router = useRouter();
  const gotoHome = () => router.push(PATH.home);
  const gotoSettings = () => router.push(PATH.settings);
  const gotoAdmin = () => router.push(ADMIN_PATH.home);
  const gotoLogin = () => router.push(PATH.login);
  //
  return (
    <>
      <DropdownMenuItem
        onClick={gotoHome}
        className={menuItemStyles}
      >
        Home
      </DropdownMenuItem>
      <DropdownMenuItem
        onClick={gotoSettings}
        className={menuItemStyles}
      >
        Settings
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        onClick={gotoAdmin}
        className={menuItemStyles}
      >
        Admin
      </DropdownMenuItem>
      <DropdownMenuItem
        onClick={gotoLogin}
        className={menuItemStyles}
      >
        Sign {isAuth ? "out" : "in"}
      </DropdownMenuItem>
    </>
  );
};

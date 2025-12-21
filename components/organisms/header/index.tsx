import { PropsWithChildren } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, EllipsisVerticalIcon } from "lucide-react";
//
import {
  DropdownMenuGroup,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../../shadcn/ui/dropdown-menu";
import { AppAvatar } from "../../atoms/app-avatar";
import { APP } from "@/constants/APP";
import { COLOR } from "@/constants/COLOR";
import { HeaderMenu } from "./menu";

interface Props extends PropsWithChildren {
  title?: string;
  canGoBack?: boolean;
}

export const Header: React.FC<Props> = ({
  children,
  title,
  canGoBack = true,
}) => {
  const router = useRouter();
  //
  return (
    <header className="bg-brand px-4 shadow-lg">
      <div className="flex-center-between h-[60px] gap-2">
        {/* LEFT */}
        <figure className="flex items-center gap-2.5">
          {title ? (
            <>
              {canGoBack && (
                <ArrowLeftIcon
                  size={24}
                  color={COLOR.white}
                  onClick={() => router.back()}
                />
              )}
              <p className="text-title-lg text-white">{title}</p>
            </>
          ) : (
            <>
              <AppAvatar src={"/logo.png"} alt="Z" />
              <figcaption className="text-title-lg text-white">
                {APP.name}
              </figcaption>
            </>
          )}
        </figure>

        {/* RIGHT */}
        {title ? (
          <div className="flex items-center gap-4">
            {children}
            <DropdownMenu>
              <DropdownMenuTrigger className="m-0 p-0">
                <EllipsisVerticalIcon size={24} color={COLOR.white} />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="mt-4 w-[160px]" align="end">
                <HeaderMenu />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger className="m-0 p-0">
              <AppAvatar src={"/images/my-avatar.png"} alt="U" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mt-4 w-[160px]" align="end">
              <DropdownMenuLabel className="flex items-center gap-2">
                {/* <CircleUserIcon className="max-w-[16px]" /> */}
                Hi, Emmanuel
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <HeaderMenu isAuth />
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
};

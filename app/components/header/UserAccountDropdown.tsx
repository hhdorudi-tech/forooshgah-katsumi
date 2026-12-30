"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react";

interface UserAccountDropdownProps {
  user: {
    name: string | null;
    email: string | null;
    role: string;
  };
}

export default function UserAccountDropdown({
  user,
}: UserAccountDropdownProps) {
  const isAdmin = user.role === "ADMIN";

  const displayName = user.name || "کاربر کاتسومی";
  const userInitial = displayName.charAt(0).toUpperCase();

  return (
    <DropdownMenu>
      {/* Trigger */}
      <DropdownMenuTrigger
      className={'h-fit hidden md:flex'}
        render={
          <Button
            variant="ghost"
            className="flex items-center gap-2 rounded-full px-2 hover:bg-rose-50 hover:text-rose-600"
          />
        }
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-600">
          {userInitial}
        </span>

        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>

      {/* Content */}
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-60"
      >
        {/* User Information */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-1">
            <span className="truncate text-sm font-semibold">
              {displayName}
            </span>

            <span className="truncate text-xs font-normal text-muted-foreground">
              {user.email}
            </span>

            <span className="mt-1 w-fit rounded-full bg-rose-50 px-2 py-1 text-[10px] font-medium text-rose-600">
              {isAdmin ? "مدیر فروشگاه" : "مشتری"}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Navigation */}
        <DropdownMenuGroup>
          {isAdmin && (
            <DropdownMenuItem
              render={
                <Link
                  href="/admin"
                  className="flex cursor-pointer items-center gap-2"
                />
              }
            >
              <LayoutDashboard className="size-4" />
              پنل مدیریت
            </DropdownMenuItem>
          )}

          <DropdownMenuItem
            render={
              <Link
                href="/profile"
                className="flex cursor-pointer items-center gap-2"
              />
            }
          >
            <UserRound className="size-4" />
            پروفایل من
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Logout */}
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut className="size-4" />
            خروج از حساب کاربری
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

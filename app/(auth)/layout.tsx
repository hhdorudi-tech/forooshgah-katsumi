import { auth } from "@/auth";
import { redirect, RedirectType } from "next/navigation";
import React from "react";

export const instant = false;
type Props = {
  children: React.ReactNode;
};
const layout = async ({ children }: Props) => {
  const session = await auth();
  if (session?.user)
    redirect(process.env.LOGIN_REDIRECT as string, RedirectType.replace);

  return <>{children}</>;
};

export default layout;

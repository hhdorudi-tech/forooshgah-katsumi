import { auth } from "@/auth";
import { prisma } from "@/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { redirect } from "next/navigation";

export async function getCachedUserAccess(userId: string) {
  "use cache";

  // عمر Cache
  cacheLife("hours");

  // Cache اختصاصی هر کاربر
  cacheTag(`user-access-${userId}`);

  return prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      role: true,
    },
  });
}

export async function getCurrentUserAccess() {
  // auth نباید داخل use cache باشد.
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/signin");
  }

  return getCachedUserAccess(session.user.id);
}

export async function requireAdmin() {
  const user = await getCurrentUserAccess();

  if (!user || user.role !== "ADMIN") {
    redirect("/signin");
  }

  return user;
}

export async function isAdmin() {
  const user = await getCurrentUserAccess();

  return !!user && user.role === "ADMIN";
}

export async function getAuthenticatedUserId(): Promise<string> {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/signin");
  }

  return session.user.id;
}

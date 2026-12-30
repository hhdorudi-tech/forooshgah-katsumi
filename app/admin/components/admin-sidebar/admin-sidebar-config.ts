import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tags,
  FolderTree,
  LocateFixed,
  Palette,
  ALargeSmall,
  Wallpaper,
  MessageSquare,
  CreditCard,
} from "lucide-react";

export const adminNavigation = [
  {
    title: "داشبورد",
    url: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "بنرها",
    url: "/admin/hero-banners",
    icon: Wallpaper,
  },
  {
    title: "برندها",
    url: "/admin/brands",
    icon: Tags,
  },
  {
    title: "دسته‌بندی‌ها",
    url: "/admin/categories",
    icon: FolderTree,
  },
  {
    title: "رنگ ",
    url: "/admin/colors",
    icon: Palette,
  },
  {
    title: "سایز",
    url: "/admin/sizes",
    icon: ALargeSmall,
  },
  {
    title: "محصولات",
    url: "/admin/products",
    icon: Package,
  },
  {
    title: "نظرات",
    url: "/admin/comments",
    icon: MessageSquare,
  },
  {
    title: "سفارش‌ها",
    url: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "تراکنش‌های پرداخت",
    url: "/admin/payments",
    icon: CreditCard,
  },
  {
    title: "کاربران",
    url: "/admin/users",
    icon: Users,
  },
  {
    title: "آدرس ها",
    url: "/admin/addresses",
    icon: LocateFixed,
  },
  //   {
  //     title: "Analytics",
  //     url: "/admin/analytics",
  //     icon: ChartNoAxesCombined,
  //   },
  //   {
  //     title: "Settings",
  //     url: "/admin/settings",
  //     icon: Settings,
  //   },
] as const;

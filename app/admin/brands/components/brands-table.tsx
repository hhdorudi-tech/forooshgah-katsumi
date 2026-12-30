"use client";

import { Globe, Package } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { BrandFormDialog } from "./brand-form-dialog";
import { DeleteBrandDialog } from "./delete-brand-dialog";
import ActivityBadge from "../../components/table-features/ActivityBadge";
import { Brand } from "@/types/brand";
import AttributePagination from "../../components/table-features/AttributePagination";

type Props = {
  brands: Brand[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isPending: boolean;
};

export function BrandsTable({ brands, pagination, isPending }: Props) {
  return (
    <div className="space-y-4">
      <div
        className={`rounded-md border transition-opacity ${isPending ? "opacity-50" : ""}`}
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-start">برند</TableHead>
              <TableHead className="text-start">وضعیت</TableHead>
              <TableHead className="text-start">محصولات</TableHead>
              <TableHead className="text-start">وبسایت</TableHead>
              <TableHead className="text-start">تاریخ ایجاد</TableHead>
              <TableHead className="text-end">اقدامات</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {brands.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Package className="size-8" />
                    <p>هیچ برندی یافت نشد.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              brands.map((brand) => (
                <TableRow key={brand.id}>
                  <TableCell>
                    <div className="flex items-center gap-3 ">
                      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
                        {brand.logo ? (
                          <img
                            src={`/media/${brand.logo}`}
                            alt={brand.name}
                            className="size-full object-contain"
                          />
                        ) : (
                          <span className="text-sm font-bold">
                            {brand.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="font-medium">{brand.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {brand.slug}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="">
                    <ActivityBadge isActive={brand.isActive} />
                  </TableCell>

                  <TableCell>{brand._count.products}</TableCell>

                  <TableCell className="">
                    {brand.website ? (
                      <a
                        href={brand.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm  h-full text-muted-foreground hover:text-primary"
                      >
                        <Globe className="size-3.5" />
                        مشاهده
                      </a>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>

                  <TableCell className="text-sm text-muted-foreground">
                    {new Intl.DateTimeFormat("fa-IR", {
                      calendar: "persian",
                      dateStyle: "medium",
                    }).format(new Date(brand.createdAt))}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <BrandFormDialog brand={brand} />

                      <DeleteBrandDialog id={brand.id} name={brand.name} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AttributePagination
        basePath="/admin/brands"
        label="برند"
        pagination={pagination}
      />
    </div>
  );
}

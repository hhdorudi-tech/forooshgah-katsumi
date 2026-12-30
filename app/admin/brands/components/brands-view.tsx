"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrandFormDialog } from "./brand-form-dialog";
import { BrandsTable } from "./brands-table";
import TableSearch from "../../components/TableSearch";
import { Brand } from "@/types/brand";
import { PageEntrance } from "@/app/components/animations/page-entrance";
import StateCard from "../../components/StateCard";
import { CheckCircle2, CircleX, Tags } from "lucide-react";
import { activityItems } from "@/constants";

type Props = {
  brands: Brand[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: {
    search: string;
    status: string;
  };
  stats: {
    total: number;
    active: number;
    inactive: number;
  };
};

export function BrandsView({ brands, pagination, filters, stats }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("page");

    startTransition(() => {
      router.push(`/admin/brands?${params.toString()}`);
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageEntrance delay={0}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">برند</h1>

            <p className="mt-1 text-sm text-muted-foreground">
              برندهای فروشگاه و محصولات آنها را مدیریت کنید.
            </p>
          </div>

          <BrandFormDialog />
        </div>
      </PageEntrance>

      {/* Statistics */}
      <PageEntrance delay={100}>
        <div className="grid gap-4 sm:grid-cols-3">
          <StateCard
            icon={Tags}
            value={stats.total}
            title="مجموع برندها"
            className="text-blue-500"
          />
          <StateCard
            value={stats.active}
            title="برندهای فعال"
            icon={CheckCircle2}
            className="text-green-500"
          />
          <StateCard
            value={stats.inactive}
            title="برندهای غیرفعال"
            icon={CircleX}
            className="text-red-500"
          />
        </div>
      </PageEntrance>
      <PageEntrance delay={200}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">جستجو و فیلتر برندها</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <TableSearch
              pageLink="/admin/brands"
              search={filters.search}
              status={filters.status}
              updateFilters={updateFilters}
              placeholder="جستوجو برند..."
              activityItems={activityItems}
            />
          </CardContent>
        </Card>
      </PageEntrance>

      {/* Filters */}
      <PageEntrance delay={300}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">همه برندها</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <BrandsTable
              brands={brands}
              pagination={pagination}
              isPending={isPending}
            />
          </CardContent>
        </Card>
      </PageEntrance>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

interface Props {
  search: string;
  updateFilters: (key: string, value: string) => void;
  status: string;
  paymentStatus?: string;
  pageLink: string;
  placeholder: string;
  activityItems?: {
    label: string;
    value: string;
  }[];
}

const TableSearch = ({
  search,
  status,
  updateFilters,
  pageLink,
  placeholder,
  activityItems,
  paymentStatus
}: Props) => {
  const router = useRouter();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const searchValue = formData.get("search")?.toString() ?? "";

    updateFilters("search", searchValue);
  };
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <form onSubmit={handleSubmit} className="relative flex-1">
        <Button
          variant={"ghost"}
          type="submit"
          className={"absolute left-0 top-1/2 -translate-y-1/2"}
        >
          <Search className=" size-4  text-muted-foreground" />
        </Button>

        <Input
          name="search"
          defaultValue={search}
          placeholder={placeholder}
          className="pl-9"
        />
      </form>

      {activityItems && activityItems?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activityItems.map((item) => (
            <Button
              key={item.value}
              size="sm"
              variant={status === item.value ? "default" : "outline"}
              onClick={() => updateFilters("status", item.value)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      )}

      {(search || (status && status !== "all") || (paymentStatus && paymentStatus !== "all")) && (
        <Button variant="ghost" size="sm" onClick={() => router.push(pageLink)}>
          <X className="mr-1 size-4" />
          حذف
        </Button>
      )}
    </div>
  );
};

export default TableSearch;

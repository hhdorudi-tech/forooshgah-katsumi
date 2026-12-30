"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Loader2 } from "lucide-react";

import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import ImageUploader, {
  type UploadedImage,
} from "@/app/components/UploadImage";
import { createBrand, updateBrand } from "@/actions/admin/brand";
import { Brand } from "@/types/brand";

function createSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function getInitialLogo(brand?: Brand): UploadedImage[] {
  if (!brand?.logo) return [];

  const filename = brand.logo.split("/").pop()!;

  return [
    {
      id: brand.logo,
      filename,
      folder: "brands",
      url: `/media/${brand.logo}`,
      width: 0,
      height: 0,
      size: 0,
      format: "webp",
    },
  ];
}

export function BrandFormDialog({ brand }: { brand?: Brand }) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const initialLogo = useMemo(
    () => getInitialLogo(brand),
    [brand?.id, brand?.logo],
  );

  const [logo, setLogo] = useState<UploadedImage[]>(initialLogo);

  useEffect(() => {
    setLogo(initialLogo);
  }, [initialLogo]);

  const editing = Boolean(brand);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      slug: String(formData.get("slug") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim() || null,
      logo: logo[0] ? `${logo[0].folder}/${logo[0].filename}` : null,
      website: String(formData.get("website") ?? "").trim() || null,
      isActive: formData.get("isActive") === "on",
    };

    setLoading(true);

    try {
      const result = editing
        ? await updateBrand(brand!.id, payload)
        : await createBrand(payload);

      if (!result.success) {
        throw new Error(result.message || "Something went wrong.");
      }

      toast.add({
        title: editing
          ? "برند با موفقیت به‌روزرسانی شد."
          : "برند با موفقیت ایجاد شد.",
        type: "success",
      });

      setOpen(false);
      setLogo([]);
      router.refresh();
    } catch (error) {
      toast.add({
        title: error instanceof Error ? error.message : "مشکلی پیش آمد.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          editing ? (
            <Button variant="ghost" size="icon" aria-label="Edit brand">
              <Pencil className="size-4" />
            </Button>
          ) : (
            <Button>
              <Plus className="mr-2 size-4" />
              ایجاد برند
            </Button>
          )
        }
      />

      <DialogContent className="sm:max-w-130">
        <DialogHeader>
          <DialogTitle>{editing ? "ویرایش برند" : "ایجاد برند"}</DialogTitle>

          <DialogDescription>
            {editing
              ? "اطلاعات برند خود را به‌روز کنید."
              : "یک برند جدید به فروشگاه خود اضافه کنید."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">نام برند</Label>

            <Input
              id="name"
              name="name"
              defaultValue={brand?.name}
              placeholder="Nike"
              required
              minLength={2}
              onChange={(event) => {
                const input = event.currentTarget;

                const slugInput = input.form?.elements.namedItem(
                  "slug",
                ) as HTMLInputElement | null;

                if (!editing && slugInput) {
                  slugInput.value = createSlug(input.value);
                }
              }}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="slug">اسلاگ</Label>

            <Input
              id="slug"
              name="slug"
              dir="ltr"
              defaultValue={brand?.slug}
              placeholder="nike"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">توصیف برند</Label>

            <Textarea
              id="description"
              name="description"
              defaultValue={brand?.description ?? ""}
              placeholder="یک توصیف کوتاه از برند بنویسید..."
              rows={3}
            />
          </div>

          <div className="grid gap-2">
            <Label>لوگوی برند</Label>

            <ImageUploader
              key={`${brand?.id ?? "new"}-${brand?.logo ?? ""}`}
              folder="brands"
              multiple={false}
              initialImages={initialLogo}
              onChange={setLogo}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="website">وبسایت رسمی</Label>

            <Input
              id="website"
              name="website"
              type="url"
              defaultValue={brand?.website ?? ""}
              placeholder="https://example.com"
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={brand?.isActive ?? true}
              className="size-4 accent-primary"
            />
            برند فعال
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              لغو
            </Button>

            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 size-4 animate-spin" />}

              {editing ? "ذخیره تغییرات" : "ایجاد برند"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

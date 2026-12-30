"use client";

import { useEffect, useRef, useState } from "react";

import { ImagePlus, Trash2, Loader2 } from "lucide-react";

import { FileWithPreview, ImageCropper } from "@/components/ImageCropper";

export type UploadedImage = {
  id: string;
  filename: string;
  url: string;
  folder: string;
  width: number;
  height: number;
  size: number;
  format: string;
};

type Props = {
  folder: "products" | "brands" | "categories" | "hero-banners";
  multiple?: boolean;
  initialImages?: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
};

type UploadResponse = {
  error?: string;
  image?: UploadedImage;
};

type DeleteResponse = {
  error?: string;
};

const EMPTY_IMAGES: UploadedImage[] = [];

export default function ImageUploader({
  folder,
  multiple = true,
  initialImages = EMPTY_IMAGES,
  onChange,
}: Props) {
  const [images, setImages] = useState<UploadedImage[]>(() => initialImages);

  const [pendingFiles, setPendingFiles] = useState<FileWithPreview[]>([]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // برای آزادسازی URLها هنگام unmount
  const pendingFilesRef = useRef<FileWithPreview[]>([]);

  const selectedFile = pendingFiles[0] ?? null;

  useEffect(() => {
    pendingFilesRef.current = pendingFiles;
  }, [pendingFiles]);

  useEffect(() => {
    setImages(initialImages);
  }, [initialImages]);

  useEffect(() => {
    setDialogOpen(pendingFiles.length > 0);
  }, [pendingFiles.length]);

  useEffect(() => {
    return () => {
      pendingFilesRef.current.forEach((file) => {
        URL.revokeObjectURL(file.preview);
      });
    };
  }, []);

  const updateImages = (updated: UploadedImage[]) => {
    setImages(updated);
    onChange(updated);
  };

  // انتخاب فایل‌ها
  const handleFileSelect = (files: FileList | null) => {
    if (!files?.length) return;

    setError("");

    const selected: FileWithPreview[] = Array.from(files).map((file) =>
      Object.assign(file, {
        preview: URL.createObjectURL(file),
      }),
    );

    setPendingFiles((current) =>
      multiple ? [...current, ...selected] : selected.slice(0, 1),
    );
  };

  // تبدیل Base64 به File
  const dataUrlToFile = async (
    dataUrl: string,
    originalFile: File,
  ): Promise<File> => {
    const response = await fetch(dataUrl);
    const blob = await response.blob();

    const filename = originalFile.name.replace(/\.[^.]+$/, ".png");

    return new File([blob], filename, {
      type: "image/png",
      lastModified: Date.now(),
    });
  };

  // ارسال فایل به API
  const uploadOne = async (file: File) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("folder", folder);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = (await response.json()) as UploadResponse;

    if (!response.ok || !data.image) {
      throw new Error(data.error || "آپلود تصویر ناموفق بود.");
    }

    const updated = multiple ? [...images, data.image] : [data.image];

    updateImages(updated);
  };

  // حذف فایل فعلی از صف
  const finishCurrentFile = () => {
    setPendingFiles((current) => {
      const [finished, ...remaining] = current;

      if (finished) {
        URL.revokeObjectURL(finished.preview);
      }

      return remaining;
    });
  };

  // آپلود تصویر برش‌خورده
  const handleCrop = async (croppedImage: string) => {
    if (!selectedFile || loading) return;

    setLoading(true);
    setError("");

    try {
      const croppedFile = await dataUrlToFile(croppedImage, selectedFile);

      await uploadOne(croppedFile);

      finishCurrentFile();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "آپلود تصویر ناموفق بود.";

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // آپلود تصویر اصلی بدون برش
  const handleSkipCrop = async () => {
    if (!selectedFile || loading) return;

    setLoading(true);
    setError("");

    try {
      await uploadOne(selectedFile);

      finishCurrentFile();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "آپلود تصویر ناموفق بود.";

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // حذف تصویر آپلودشده
  const remove = async (image: UploadedImage) => {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/upload/${encodeURIComponent(image.folder)}/${encodeURIComponent(image.filename)}`,
        {
          method: "DELETE",
        },
      );

      const data = (await response.json()) as DeleteResponse;

      if (!response.ok) {
        throw new Error(data.error || "حذف تصویر ناموفق بود.");
      }

      const updated = images.filter((item) => item.id !== image.id);

      updateImages(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف تصویر ناموفق بود.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* انتخاب تصویر */}
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 transition hover:bg-gray-50 dark:hover:bg-muted/40">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple={multiple}
          disabled={loading || pendingFiles.length > 0}
          className="hidden"
          onChange={(event) => {
            handleFileSelect(event.target.files);
            event.target.value = "";
          }}
        />

        {loading ? (
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        ) : (
          <ImagePlus className="size-8 text-muted-foreground" />
        )}

        <span className="mt-3 font-semibold">
          {loading ? "در حال پردازش تصویر..." : "تصاویر را انتخاب کنید"}
        </span>

        <span className="mt-2 text-sm text-gray-500">
          حداکثر ۵ مگابایت برای هر تصویر
        </span>

        <span className="mt-1 text-xs text-muted-foreground">
          پس از انتخاب، امکان برش یا آپلود مستقیم دارید.
        </span>
      </label>

      {/* خطا */}
      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      {/* تصاویر آپلودشده */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {images.map((image) => (
          <div key={image.id} className="relative">
            <img
              src={image.url}
              alt="تصویر آپلود شده"
              className="h-32 w-full rounded-lg border object-cover"
            />

            <button
              type="button"
              onClick={() => void remove(image)}
              disabled={loading}
              className="absolute right-2 top-2 rounded-md bg-red-500 p-2 text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="حذف تصویر"
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Trash2 className="size-4" />
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Cropper */}
      <ImageCropper
        dialogOpen={dialogOpen}
        setDialogOpen={setDialogOpen}
        selectedFile={selectedFile}
        onCrop={handleCrop}
        onSkip={handleSkipCrop}
        isProcessing={loading}
      />

      {/* تعداد فایل‌های باقی‌مانده */}
      {pendingFiles.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {pendingFiles.length.toLocaleString("fa-IR")} تصویر در صف پردازش
        </p>
      )}
    </div>
  );
}

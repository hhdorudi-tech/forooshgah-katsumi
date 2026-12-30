"use client";

import React, { type SyntheticEvent } from "react";

import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  type Crop,
  type PixelCrop,
} from "react-image-crop";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
} from "@/components/ui/dialog";


import "react-image-crop/dist/ReactCrop.css";

import { CropIcon, Loader2, Trash2Icon } from "lucide-react";

export type FileWithPreview = File  & {
  preview: string;
};

interface ImageCropperProps {
  dialogOpen: boolean;
  setDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedFile: FileWithPreview | null;
  onCrop: (image: string) => void;
  onSkip: () => void | Promise<void>;
  isProcessing?: boolean;
}

export function ImageCropper({
  dialogOpen,
  setDialogOpen,
  selectedFile,
  onCrop,
  onSkip,
  isProcessing,
}: ImageCropperProps) {
  const aspect = 1;

  const imgRef = React.useRef<HTMLImageElement | null>(null);

  const [crop, setCrop] = React.useState<Crop>();
  const [croppedImageUrl, setCroppedImageUrl] = React.useState<string>("");

  function onImageLoad(e: SyntheticEvent<HTMLImageElement>) {
    if (aspect) {
      const { width, height } = e.currentTarget;

      setCrop(centerAspectCrop(width, height, aspect));
    }
  }

  function onCropComplete(crop: PixelCrop) {
    if (imgRef.current && crop.width && crop.height) {
      const croppedImageUrl = getCroppedImg(imgRef.current, crop);

      setCroppedImageUrl(croppedImageUrl);
    }
  }

  function getCroppedImg(image: HTMLImageElement, crop: PixelCrop): string {
    const canvas = document.createElement("canvas");

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    canvas.width = Math.round(crop.width * scaleX);
    canvas.height = Math.round(crop.height * scaleY);

    const ctx = canvas.getContext("2d");

    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      ctx.drawImage(
        image,
        crop.x * scaleX,
        crop.y * scaleY,
        crop.width * scaleX,
        crop.height * scaleY,
        0,
        0,
        canvas.width,
        canvas.height,
      );
    }

    return canvas.toDataURL("image/png", 1);
  }

  async function handleCrop() {
    if (!croppedImageUrl || isProcessing) return;

    try {
      onCrop(croppedImageUrl);
      setCroppedImageUrl("");
      setCrop(undefined);
      setDialogOpen(false);
    } catch {
      // در صورت خطای آپلود، دیالوگ باز می‌ماند.
    }
  }

  async function handleSkip() {
    if (isProcessing) return;

    try {
      await onSkip();
      setCroppedImageUrl("");
      setCrop(undefined);
      setDialogOpen(false);
    } catch {
      // در صورت خطای آپلود، دیالوگ باز می‌ماند.
    }
  }

  return (
    <Dialog
      open={dialogOpen}
      onOpenChange={(open) => {
        if (!open && selectedFile) {
          void handleSkip();
        }
      }}
    >
      <DialogContent className="gap-0 p-0">
        <div className="size-full p-6">
          {selectedFile && (
            <ReactCrop
              crop={crop}
              onChange={(_, percentCrop) => setCrop(percentCrop)}
              onComplete={onCropComplete}
              aspect={aspect}
              className="w-full"
            >
              <Avatar className="size-full rounded-none">
                <AvatarImage
                  ref={imgRef}
                  className="size-full rounded-none"
                  alt="Image Cropper Shell"
                  src={selectedFile.preview}
                  onLoad={onImageLoad}
                />

                <AvatarFallback className="size-full min-h-115 rounded-none">
                  Loading...
                </AvatarFallback>
              </Avatar>
            </ReactCrop>
          )}
        </div>

        <DialogFooter className="justify-center gap-2 p-6 pt-0">
          <Button
            size="sm"
            type="button"
            variant="outline"
            onClick={handleSkip}
            disabled={isProcessing}
          >
            آپلود بدون برش
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={handleCrop}
            disabled={!croppedImageUrl || isProcessing}
          >
            {isProcessing ? (
              <Loader2 className="ml-1.5 size-4 animate-spin" />
            ) : (
              <CropIcon className="ml-1.5 size-4" />
            )}
            برش و آپلود
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function centerAspectCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect: number,
): Crop {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 50,
        height: 50,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  );
}

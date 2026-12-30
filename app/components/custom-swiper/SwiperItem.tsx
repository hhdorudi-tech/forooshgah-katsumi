import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  slug: string;
  image: string | null;
  basePath: string;
}

const SwipperItem = ({ title, slug, image, basePath }: Props) => {
  const imageSrc =
    image && image.trim().length > 0 ? `/media/${image}` : "/img/Frame1.png";

  return (
    <Link
      href={`${basePath}?brand=${slug}`}
      // target="_blank"
      className="h-full flex flex-col items-center gap-y-1 p-2 min-w-36 dark:bg-muted-foreground border border-foreground hover:border-rose-800 rounded-md overflow-hidden"
    >
      <div className="flex-1 transition-all w-full duration-300 relative flex items-center justify-center">
        <div className="rounded-md flex items-center justify-center absolute inset-0 h-full w-full cursor-pointer">
          <Image
            alt={title}
            src={imageSrc}
            className="object-contain rounded-md hover:scale-110  transition-all duration-500"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>

      <h5 className="text-muted-foreground dark:text-muted text-xs font-medium line-clamp-1">
        {title}
      </h5>
    </Link>
  );
};

export default SwipperItem;

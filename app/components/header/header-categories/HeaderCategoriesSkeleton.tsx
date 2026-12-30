import { Skeleton } from "@/components/ui/skeleton";

const HeaderCategoriesSkeleton = () => {
  return (
    <div className="hidden md:flex items-center h-1/2 w-full justify-center py-1">
      <div className="max-w-7xl w-full flex items-center justify-between gap-x-2">

        {/* Parent categories */}
        <ul className="flex-1 flex items-center justify-between gap-x-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <li
              key={index}
              className="flex-1 flex items-center justify-center"
            >
              <Skeleton
                className={`h-4 rounded-md ${
                  index % 3 === 0
                    ? "w-24"
                    : index % 3 === 1
                      ? "w-16"
                      : "w-20"
                }`}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HeaderCategoriesSkeleton;
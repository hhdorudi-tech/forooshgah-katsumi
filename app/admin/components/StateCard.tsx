import { Card, CardContent } from "@/components/ui/card";
import React from "react";

const StateCard = ({
  title,
  value,
  icon: Icon,
  className,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  className?: React.ComponentProps<"svg">["className"];
}) => {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-2 text-2xl font-bold">
            {value.toLocaleString("fa-IR")}
          </p>
        </div>

        <div className="rounded-lg bg-muted p-3">
          <Icon className={`size-5 ${className ?? ""}`} />
        </div>
      </CardContent>
    </Card>
  );
};

export default StateCard;
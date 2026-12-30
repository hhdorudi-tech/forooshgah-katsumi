import { Badge } from "@/components/ui/badge";
import React from "react";

interface Props {
  isActive: boolean;
}

const ActivityBadge = ({ isActive }: Props) => {
  return (
    <>
      {isActive ? (
        <Badge className="bg-green-600 hover:bg-green-600">فعال</Badge>
      ) : (
        <Badge variant="secondary">غیرفعال</Badge>
      )}
    </>
  );
};

export default ActivityBadge;

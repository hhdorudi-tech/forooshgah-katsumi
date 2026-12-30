
import Header from "@/app/components/header/Header";
import type { ReactNode } from "react";


interface Props {
  children: ReactNode;
}

const MainHomeLayout = ({ children }: Props) => {
  return (
    <div className="flex flex-col">
      <Header />

      {children}
    </div>
  );
};

export default MainHomeLayout;

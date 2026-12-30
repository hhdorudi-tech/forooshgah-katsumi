import HeaderCaption from "./HeaderCaption";
import SearchAndLogin from "./SearchAndLogin";
import HeaderCategories from "./header-categories/HeaderCategories";
import HeaderCategoriesWrapper from "./header-categories/HeaderCategoriesWrapper";
import HeaderInfoNav from "./HeaderInfoNav";

const Header = () => {
  return (
    <>
      <HeaderCaption />

      <div className="sticky top-0 z-50 w-full bg-background">
        <SearchAndLogin />

        <HeaderCategoriesWrapper>
          <HeaderInfoNav />
          <HeaderCategories />
        </HeaderCategoriesWrapper>
      </div>
    </>
  );
};

export default Header;

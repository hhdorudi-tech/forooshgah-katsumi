import BrandSwipper from "./components/BrandSwipper";
import HomeHeroBanner from "./components/banner/HomeHeroBanner";
import FeaturedProductsWrapper from "./components/home/FeaturedProductsWrapper";
import NewArrivalsWrapper from "./components/home/NewArrivalsWrapper";
import SpecialOffersWrapper from "./components/home/SpecialOffersWrapper";
import MostSellWrapper from "./components/mostSell/MostSellWrapper";

export default function Home() {
  return (
    <main className=" flex flex-col p-3 gap-y-5 items-center w-full mx-auto  max-w-7xl">
      <HomeHeroBanner />

      <BrandSwipper />

      <NewArrivalsWrapper />

      <SpecialOffersWrapper />

      <MostSellWrapper />

      <FeaturedProductsWrapper />
    </main>
  );
}

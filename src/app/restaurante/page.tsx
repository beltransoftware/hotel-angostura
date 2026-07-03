import HeroRestaurant from "@/components/restaurant/HeroRestaurant";
import HistoryRestaurant from "@/components/restaurant/HistoryRestaurant";
import DigitalMenu from "@/components/restaurant/DigitalMenu";
import RestaurantGallery from "@/components/restaurant/RestaurantGallery";
import ReservationSection from "@/components/restaurant/ReservationSection";

export default function RestaurantePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroRestaurant />
      <HistoryRestaurant />
      <DigitalMenu />
      <RestaurantGallery />
      <ReservationSection />
    </div>
  );
}

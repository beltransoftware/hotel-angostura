import HeroHotel from "@/components/hotel/HeroHotel";
import HistoryHotel from "@/components/hotel/HistoryHotel";
import RoomList from "@/components/hotel/RoomList";
import AmenitiesGallery from "@/components/hotel/AmenitiesGallery";
import Promotions from "@/components/hotel/Promotions";
import PhotoGalleryMasonry from "@/components/hotel/PhotoGalleryMasonry";
import BookingSection from "@/components/hotel/BookingSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroHotel />
      <HistoryHotel />
      <RoomList />
      <AmenitiesGallery />
      <Promotions />
      <PhotoGalleryMasonry />
      <BookingSection />
    </div>
  );
}

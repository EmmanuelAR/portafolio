import Presentation from "@/components/material/Presentation";
import { slides } from "@/lib/material/slides";

export default function PresentacionDeck({ initialSlide = 1 }: { initialSlide?: number }) {
  return <Presentation slides={slides} initialSlide={initialSlide} />;
}

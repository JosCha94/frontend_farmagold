import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
interface BannerProps {
  lista: string[];
}
export default function Banner({ lista }: BannerProps) {
  return (
    <Carousel className="w-full">
      <CarouselContent>
        {lista.map((item, index) => (
          <CarouselItem key={index}>
            <Image
              src={item}
              alt={`Banner ${index + 1}`}
              width={1000}
              height={500}
              className="w-full h-[100vh] object-cover"
            ></Image>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}



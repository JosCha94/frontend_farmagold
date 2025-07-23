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
    <div className="overflow-hidden">
      <Carousel className="w-full">
        <CarouselContent>
          {lista.map((item, index) => (
            <CarouselItem key={index}>
              <Image
                src={item}
                alt={`Banner ${index + 1}`}
                width={1000}
                height={500}
                className="w-screen md:h-screen h-[50vh] object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>

  )
}



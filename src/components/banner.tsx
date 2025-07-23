interface BannerProps {
  title: string;
  image: string;
}
export default function Banner({ title, image }: BannerProps) {
  return (
    <section
      className="relative w-full md:h-screen h-[50vh] bg-cover bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="w-full h-full bg-black/30"></div>
      <h1 className="absolute z-10 md:left-[7%] left-[4%] bottom-[7%] md:text-80 text-40">{title}</h1>
    </section>
  );
}

import Image from "next/image";
interface Props {
  text: string;
}
export default function Loader({ text }: Props) {
  return (
    <div className="flex flex-col justify-center items-center gap-10">
      <Image
        src="/loading.gif"
        alt="Loading..."
        width={100}
        height={100}
        className="w-50 h-50 mt-20"
      />
      <p className="text-14">{text}</p>
    </div>
  )
}


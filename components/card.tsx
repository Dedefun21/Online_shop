
import Image from "next/image"

type card = {
    name: string,
    deskripsi: string,
    harga: number,
    stok: number,
    image: string
}
export default function CardBarang (props: card) {
 return (
   
<div
  className="relative group cursor-pointer overflow-hidden duration-500 w-64 h-80 bg-zinc-800 text-gray-50 p-5"
>
  <div className="">
    <div className="group-hover:scale-110 duration-500">
        <Image
            src={`${process.env.NEXT_PUBLIC_Base_Img}/${props.image}`}
            width={256}
            height={256}
            alt={"image"}
            className="z-20 w-full h-full object-cover"
        />
    </div>
    <div
      className="absolute w-56 left-0 p-5 -bottom-16 duration-500 group-hover:-translate-y-12"
    >
      <div
        className="absolute -z-10 left-0 w-64 h-28 opacity-0 duration-500 group-hover:opacity-50 group-hover:bg-blue-900"
      ></div>
      <span className="text-xl font-bold">{props.name}</span>
      <p className="group-hover:opacity-100 w-56 duration-500 opacity-0">
        {props.deskripsi}
      </p>
    </div>
  </div>
</div>

 )
}
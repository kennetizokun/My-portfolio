import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/">
      <div className="flex items-center gap-3">
        <Image
          src="/Kenneth_Izokun.jpg"
          alt="Kenneth Izokun picture"
          width={40}
          height={40}
          className="h-10 w-10 hidden lg:flex rounded-full border border-white object-cover"
        />
        <span className=" text-sm font-semibold tracking-tight sm:block text-gray-300 ">K.E. <span className="text-indigo-400">Izokun</span></span>
      </div>
    </Link>
  );
}

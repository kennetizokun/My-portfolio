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
          className="h-10 w-10 rounded-full border border-white object-cover"
        />
        <p className="hidden md:hidden lg:flex text-sm sm:block text-gray-300 ">Izokun K.E</p>
      </div>
    </Link>
  );
}

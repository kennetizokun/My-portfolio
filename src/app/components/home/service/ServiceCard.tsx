import Image from "next/image";

interface ServiceCardProps {
  icon: string;
  name: string;
  description: string;
}
export default function ServiceCard({
  icon,
  name,
  description,
}: ServiceCardProps) {
  return (
    <div>
      <Image src={icon} alt="service card" width={220} height={220} className="mx-auto"/>
      <h3 className="my-4 text-xl text-center md:text-2xl font-bold text-gray-200">{name}</h3>
      <p className="text-gray-300 text-center">{description}</p>
    </div>
  );
}

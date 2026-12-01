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
      <Image src={icon} alt="service card" width={220} height={220} />
      <h3 className="my-4 text-xl md:2xl font-bold text-gray-200">{name}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  );
}

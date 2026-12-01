import Header from "../../general/Header";
import ServiceCard from "./ServiceCard";

export default function ServiceSection() {
  return (
    <section id="services" className="py-10">
      <Header title="What I Offer" />
      <div className="w-[90%] sm:w-[80%] gap-20 mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        <ServiceCard
          name="Mobile and Web Application"
          icon="/web_and_mobile.jpg"
          description="Building modern, responsive websites and web applications that work smoothly across devices while delivering seamless, intuitive user experiences."
        />
        <ServiceCard
          name="UI Development and Implementation"
          icon="/web_designs.jpg"
          description="Turning Figma designs or other UI concepts into functional, responsive interfaces using React, Next.js and Tailwind CSS."
        />
        <ServiceCard
          name="API Integration"
          icon="/api.jpg"
          description="Connecting frontend applications to backend services, handling authentication, data fetching and application state."
        />
        <ServiceCard
          name="Website Maintenance and Optimization"
          icon="/web_maintenance.jpg"
          description="Fixing frontend bugs, improving responsiveness, updating existing interfaces and improving performance."
        />
      </div>
    </section>
  );
}

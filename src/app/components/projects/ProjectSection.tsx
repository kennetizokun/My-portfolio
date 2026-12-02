import Header from "../general/Header";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    imagePath: "/Choplist_Africa.png",
    title: "ChopList Africa",
    description: "Food Ordering Platform",
    role: [
      "Developed responsive frontend interfaces across the platform.",
      "Implemented seller onboarding and profile setup, including business and payment details, form validation, and user feedback.",
      "Integrated frontend screens with backend services and implemented authenticated seller experiences.",
      "Built the admin dashboard, seller menu creation, customer ordering, and order tracking screens.",
    ],
    stack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "TanStack Query",
      "Vite",
    ],
    liveUrl: "https://choplistafrica.com",
    codeUrl: "https://github.com/choplist-team/choplist",
  },
  {
    imagePath: "/huddle.jpg",
    title: "Huddle",
    description: "Team Collaboration Application",
    role: [
      "Contributed to frontend-to-backend API integration.",
      "Wrote API service functions and TanStack Query hooks to connect frontend features with backend endpoints.",
      "Implemented data-fetching and mutation workflows for features including channels and direct messaging.",
    ],
    stack: [
      "React",
      "JavaScript",
      "TanStack Query",
      "Vite",
    ],
    liveUrl: "https://huddle-group1-frontend.onrender.com",

  },
];

export default function ProjectSection() {
  return (
    <section id="projects" className="py-10">
      <Header title="Featured Projects" />

      <div className="mx-auto grid w-[90%] max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
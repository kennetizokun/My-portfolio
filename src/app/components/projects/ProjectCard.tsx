import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  imagePath: string;
  title: string;
  description: string;
  role: string[];
  stack: string[];
  liveUrl: string;
  codeUrl?: string;
}

export default function ProjectCard({
  imagePath,
  title,
  description,
  role,
  stack,
  liveUrl,
  codeUrl,
}: ProjectCardProps) {
  return (
    <article>
        <div>
        <Image
          src={imagePath}
          alt={`${title} preview`}
          width={800}
          height={600}
          className="rounded-lg"
        />
      </div>

  
      <div className="space-y-6 p-6">
        <div>
          <h3 className="text-xl font-bold text-gray-200">{title}</h3>
          <p className="mt-1 text-sm text-indigo-400">{description}</p>
        </div>

       
        <div>
          <h4 className="mb-3 font-semibold text-gray-300">My Role on the Project</h4>

          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-400">
            {role.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-gray-300">
            Stack
          </h4>

          <div className="flex flex-wrap gap-2">
            {stack.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-4">
          {liveUrl && (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
            >
              Live Demo ↗
            </Link>
          )}

          {codeUrl && (
            <Link
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
            >
              GitHub ↗
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
import Image from "next/image";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import EmmanuelPhoto from "./EmmanuelPhoto";
import SectionTitle from "./SectionTitle";

type Project = LandingCopy["projects"][number];

export default function AboutSection({ copy }: { copy: LandingCopy }) {
  return (
    <div className="grid gap-y-10 lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16">
      <div className="min-w-0 lg:col-start-2">
        <SectionTitle>{copy.aboutTitle}</SectionTitle>
        <p className="mt-6 max-w-[40ch] text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{copy.bio}</p>
      </div>
      <div className="max-w-xs lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
        <EmmanuelPhoto sizes="(min-width: 1024px) 352px, 320px" caption={copy.photoCaption} />
      </div>
      <div className="min-w-0 lg:col-start-2">
        <h3 className="text-lg font-medium">{copy.projectsTitle}</h3>
        <ul className="mt-4 border-t border-[var(--asesoria-line)]">
          {copy.projects.map((project) => (
            <li key={project.name} className="border-b border-[var(--asesoria-line)]">
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const content = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-paper)]">
        <Image src={project.logo} alt="" width={28} height={28} className="size-6 object-contain" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">
          {project.name}
          <span className="font-normal text-secondary"> · {project.role}</span>
        </span>
        <span className="mt-0.5 block text-sm leading-relaxed text-secondary">{project.line}</span>
      </span>
    </>
  );
  const className = "flex min-h-11 w-full items-center gap-4 py-4 text-left no-underline";

  if (!project.href) return <div className={className}>{content}</div>;
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={project.name}
      className={`about-project-row ${className}`}
    >
      {content}
      <span className="about-project-arrow shrink-0" aria-hidden>
        →
      </span>
    </a>
  );
}

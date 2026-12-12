import { ArrowLink } from '@/components/ui/ArrowLink';
import { SIDE_PROJECTS, WORK_PROJECTS } from '@/content';
import type { Project } from '@/types/content';

type ProjectGroupProps = Readonly<{
  id: string;
  title: string;
  projects: ReadonlyArray<Project>;
}>;

function ProjectGroup({ id, title, projects }: ProjectGroupProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="border-faint grid gap-x-10 gap-y-3 border-t py-10 md:grid-cols-[180px_minmax(0,1fr)]"
    >
      <h2
        id={`${id}-heading`}
        className="text-mute pt-1.5 font-mono text-[0.74rem] font-normal tracking-[0.08em] uppercase"
      >
        {title}
      </h2>
      <ul className="flex max-w-[66ch] flex-col">
        {projects.map((project) => (
          <li
            key={project.id}
            id={project.id}
            className="border-faint flex scroll-mt-[76px] flex-col gap-1.5 border-b py-6 first:pt-0"
          >
            <p className="text-mute font-mono text-[0.72rem] tracking-[0.06em] uppercase">
              {project.meta}
            </p>
            <h3 className="text-[1.45rem] leading-[1.2] font-extrabold tracking-[-0.015em]">
              {project.title}
            </h3>
            <p className="text-grey text-[1.08rem] leading-[1.55]">{project.text}</p>
            <ArrowLink
              href={project.href}
              external={project.external}
              className="mt-1.5 text-[0.9rem]"
            >
              {project.cta}
            </ArrowLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Every project, in two plain lists: work first, then side projects. */
export function ProjectsSection() {
  return (
    <div className="mx-auto max-w-[1280px] px-[5vw] pb-[56px]">
      <ProjectGroup id="work" title="At work" projects={WORK_PROJECTS} />
      <ProjectGroup id="side" title="On my own time" projects={SIDE_PROJECTS} />
    </div>
  );
}

import Image from "next/image";
import { Link } from "@i18n/routing";
import { ThemedH2, ThemedH4, ThemedP } from "@components/atoms/ThemedText";
import { ArrowCTA, ExternalCTA } from "@components/atoms/Buttons";
import type { ComponentProps } from "@app-types/PageProps";

export const ClientsSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-8 max-w-6xl">
      <ThemedH2 className="font-bold text-center">{content?.title}</ThemedH2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content?.projects.map((project) => (
          <li
            key={project.name}
            className="flex flex-col gap-4 p-6 rounded-2xl glass-morphism-panel">
            <div className="grid h-32 p-4 rounded-lg place-items-center bg-light-snow/70 dark:bg-dark-midnight/50">
              <Image
                src={project.imageUrl}
                alt=""
                width={300}
                height={300}
                className="object-contain w-full h-24 dark:invert"
              />
            </div>
            <p className="text-sm font-bold text-light-violet dark:text-dark-lavender">
              {project.projectInfo}
            </p>
            <ThemedH4
              as="h3"
              className="font-bold">
              {project.name}
            </ThemedH4>
            <ThemedP className="grow">{project.jobDone}</ThemedP>
            <div className="flex flex-wrap gap-2">
              {project.caseStudy && (
                <Link
                  href={{
                    pathname: "/portfolio/[slug]",
                    params: { slug: project.caseStudy },
                  }}
                  className="rounded-full">
                  <ArrowCTA className="px-5!">{content.readCaseStudy}</ArrowCTA>
                </Link>
              )}
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full">
                <ExternalCTA className="px-5!">
                  {content.visitSite}
                  <span className="sr-only"> ({content.newTab})</span>
                </ExternalCTA>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

import Image from "next/image";
import { ThemedH2, ThemedH4, ThemedP } from "@components/atoms/ThemedText";
import { ExternalCTA } from "@components/atoms/Buttons";
import type { ComponentProps } from "@app-types/PageProps";

// Personal experiments and practice projects, kept apart from the client work
export const LabSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-8 max-w-6xl">
      <div className="grid gap-2 text-center justify-items-center">
        <ThemedH2 className="font-bold">{content?.title}</ThemedH2>
        <ThemedP className="max-w-2xl">{content?.description}</ThemedP>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content?.projects.map((project) => (
          <li
            key={project.name}
            className="flex flex-col gap-3 p-6 rounded-2xl glass-morphism-panel">
            {/* The project's name is right below, so the screenshot is decorative */}
            {project.image && (
              <Image
                src={project.image}
                alt=""
                width={600}
                height={400}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top w-full rounded-md aspect-3/2"
              />
            )}
            <ThemedH4
              as="h3"
              className="font-bold">
              {project.name}
            </ThemedH4>
            <ThemedP className="grow">{project.description}</ThemedP>
            {project.note && (
              <ThemedP className="text-sm italic">{project.note}</ThemedP>
            )}
            {project.tech && (
              <ThemedP className="text-sm">
                <span className="font-bold">{content.techLabel}</span>{" "}
                {project.tech}
              </ThemedP>
            )}
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-full w-fit">
                <ExternalCTA>
                  {content.linkLabel}
                  <span className="sr-only">
                    {" "}
                    {project.name} ({content.newTab})
                  </span>
                </ExternalCTA>
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

import { ThemedH2, ThemedH4, ThemedP } from "@components/atoms/ThemedText";
import type { ComponentProps } from "@app-types/PageProps";

// Personal experiments, kept apart from the client work
export const LabSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-6 max-w-3xl">
      <div className="grid gap-2 text-center justify-items-center">
        <ThemedH2 className="font-bold">{content?.title}</ThemedH2>
        <ThemedP className="max-w-2xl">{content?.description}</ThemedP>
      </div>
      <ul className="grid gap-6">
        {content?.projects.map((project) => (
          <li
            key={project.name}
            className="grid gap-3 p-6 rounded-lg glass-morphism-panel">
            <ThemedH4
              as="h3"
              className="font-bold">
              {project.name}
            </ThemedH4>
            <ThemedP>{project.description}</ThemedP>
            <ThemedP className="text-sm italic">{project.note}</ThemedP>
            <ThemedP className="text-sm">
              <span className="font-bold">{content.techLabel}</span>{" "}
              {project.tech}
            </ThemedP>
          </li>
        ))}
      </ul>
    </section>
  );
};

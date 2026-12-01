import { ThemedH2 } from "@components/atoms/ThemedText";
import ProjectCards from "./ProjectCard";
import type { ComponentProps } from "@app-types/PageProps";

export const ProjectSection = ({ content }: ComponentProps) => {
  return (
    <section className="py-12">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center">
          {/* h2 (the page already has an h1), sized like the h1 */}
          <ThemedH2 className="font-bold md:text-h1 md:leading-h1">
            {content?.title}
          </ThemedH2>
        </div>
        <div className="mt-10 animate-PageAppearRight">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCards content={content} />
          </div>
        </div>
      </div>
    </section>
  );
};

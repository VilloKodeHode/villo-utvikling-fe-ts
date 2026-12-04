import Image from "next/image";
import { ThemedH2, ThemedH4, ThemedP } from "@components/atoms/ThemedText";
import type { ComponentProps } from "@app-types/PageProps";

// Work experience, in the same card style as the client projects
export const EmploymentSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-8 max-w-6xl">
      <ThemedH2 className="font-bold text-center">{content?.title}</ThemedH2>
      <ul className="grid gap-6 sm:grid-cols-2">
        {content?.companies.map((company) => (
          <li
            key={company.name + company.jobTitle}
            className="flex flex-col gap-4 p-6 rounded-2xl glass-morphism-panel">
            {/* The company's name is right below, so the logo is decorative */}
            <div className="grid h-24 p-4 rounded-lg place-items-center bg-light-snow/70 dark:bg-dark-ice/90">
              <Image
                src={company.imageUrl}
                alt=""
                width={300}
                height={150}
                className="object-contain w-auto h-14"
              />
            </div>
            <div className="grid gap-1">
              <ThemedH4
                as="h3"
                className="font-bold">
                {company.jobTitle}
              </ThemedH4>
              <a
                href={company.href}
                className="font-bold underline w-fit underline-offset-4 hover:no-underline text-light-violet dark:text-dark-lavender">
                {company.name}
              </a>
            </div>
            <ThemedP className="grow">{company.jobDone}</ThemedP>
            <div className="grid gap-2">
              <p className="text-sm font-bold text-light-obsidian dark:text-dark-ice">
                {content.skillsUsedLabel}
              </p>
              <ul className="flex flex-wrap gap-2">
                {company.skillsUsed.map((skill) => (
                  <li
                    key={skill.name}
                    className="px-3 py-1 text-sm rounded-full bg-light-mist text-light-obsidian dark:bg-dark-slate dark:text-dark-ice">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

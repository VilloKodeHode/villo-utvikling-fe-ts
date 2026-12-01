import { BadgeButton } from "@components/atoms/Buttons";
import {
  ShrinkingThemedP,
  ThemedH2,
  ThemedP,
} from "@components/atoms/ThemedText";
import Image from "next/image";
import Link from "next/link";

export const EmploymentSection = ({ content }) => {
  return (
    <section className="px-4 gap-10 grid max-w-7xl sm:px-6 lg:px-8">
      <ThemedH2 className="px-12 font-bold text-center">{content.title} </ThemedH2>
      <div className="flex flex-wrap items-center justify-center py-4 gap-8">
        {content.companies.map((company, index) => (
          <div
            key={company.name + index}
            className={`shadow-md gap-2 lg:gap-4 flex flex-col justify-between overflow-hidden h-94 md:w-125 w-full hover:scale-102
                ${company.colors.shadow}
                 transition-all rounded-lg bg-light-mist dark:bg-dark-onyx`}
          >
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={company.href}
              className="gap-4 h-36 bg-light-graphite hover:bg-light-charcoal dark:bg-dark-slate dark:hover:bg-dark-storm transition-colors flex items-center md:flex-row flex-col p-2 md:p-6 w-full md:justify-between justify-center"
            >
              <Image
                className="md:h-full h-1/2 w-fit"
                src={company.imageUrl}
                alt={company.name}
                width={800}
                height={600}
              />
              <h3
                className={`${company.colors.text} md:text-2xl text-lg h-fit font-bold`}
              >
                {company.jobTitle}
              </h3>
            </Link>

            <ShrinkingThemedP className="max-w-md px-2 md:px-6">
              {company.jobDone}
            </ShrinkingThemedP>

            <div className="h-fit p-2">
              <ThemedP className="mb-1">{content.skillsUsedLabel}</ThemedP>
              <div className="flex flex-wrap gap-2">
                {company.skillsUsed.map((skill) => (
                  <a
                    key={skill.name + index}
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BadgeButton key={skill.name} className="">
                      {skill.name}
                    </BadgeButton>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

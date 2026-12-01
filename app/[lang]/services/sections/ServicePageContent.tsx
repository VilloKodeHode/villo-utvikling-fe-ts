import { ReadMoreButton } from "@components/atoms/Buttons";
import {
  ThemedH1,
  ThemedH2,
  ThemedH3,
  ThemedH4,
  ThemedP,
} from "@components/atoms/ThemedText";
import type { ComponentPropsWithParams } from "@app-types/PageProps";
import { Link } from "@i18n/routing";

export const ServicePageContent = ({
  content,
  showOnScroll,
  id = "service_section",
  headingLevel = 2,
}: ComponentPropsWithParams & { headingLevel?: 1 | 2 }) => {
  // On /services this section is the page's main heading (h1),
  // on the home page it is a section further down (h2).
  const Title = headingLevel === 1 ? ThemedH1 : ThemedH2;
  const cardHeading = headingLevel === 1 ? "h2" : "h3";

  return (
    <section
      id={id}
      className="w-full py-2">
      <div
        className={`flex flex-col mx-auto md:gap-10 gap-6 max-w-7xl  ${
          showOnScroll ? "opacity-0 animate-on-scroll" : ""
        }`}>
        <div className="grid gap-2">
          <Title className="font-bold text-center">{content?.title}</Title>
          <ThemedH3
            as="p"
            className="text-center">
            {content?.subtitle}
          </ThemedH3>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {content?.cards?.map((item) => (
            <li key={item.title}>
              <ServiceCard
                title={item.title}
                text={item.text}
                href={item.href}
                buttonText={item.buttonText}
                headingAs={cardHeading}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export const ServiceCard = ({ title, text, href, buttonText, headingAs }) => {
  return (
    <Link
      href={href}
      className="block cursor-pointer rounded-sm">
      <div
        className={`relative z-[99] max-w-sm md:mt-0 md:col-span-1 group grid gap-2 min-h-[240px] p-6 glass-morphism interactive-box`}>
        <ThemedH4
          as={headingAs}
          className={`font-bold z-10 max-w-fit transition-colors dark:group-hover:text-dark-lavender ease-linear group-hover:text-light-violet`}>
          {title}
        </ThemedH4>
        <ThemedP>{text}</ThemedP>
        <ReadMoreButton className="self-end">{buttonText}</ReadMoreButton>
      </div>
    </Link>
  );
};

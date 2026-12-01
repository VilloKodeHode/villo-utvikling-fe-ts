import { ThemedH2, ThemedH5, ThemedP } from "@components/atoms/ThemedText";
import Image from "next/image";

export const TestemonialsSection = ({ content }) => {
  return (
    <section className="flex flex-col items-center gap-8">
      <div className="text-center">
        <ThemedH2 className="px-12 font-bold text-center">
          {content.sectionTitle}
        </ThemedH2>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {content.testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="grid grid-cols-1 xl:grid-cols-[1fr_2fr] overflow-hidden xl:grid-rows-1 grid-rows-[270px_1fr] gap-4 rounded-xl glass-morphism-card">
            <div className="relative">
              <Image
                className="object-cover w-full h-full"
                src={testimonial.src}
                alt={testimonial.person}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="relative z-10 flex flex-col justify-between p-3">
              <Image
                className="absolute h-full w-full -z-10 transform -translate-x-1/2 -translate-y-1/2 opacity-5 dark:opacity-30 top-1/2 left-1/2"
                src={testimonial.logoSrc}
                alt=""
                width={300}
                height={300}
              />
              <div className="flex flex-col justify-between h-full">
                <ThemedP className="z-20 max-w-xs italic">
                  {testimonial.testimonial}
                </ThemedP>
                <div>
                  <ThemedH5
                    as="p"
                    className="z-20 max-w-xs font-normal">
                    - {testimonial.person}
                  </ThemedH5>
                  <ThemedH5
                    as="p"
                    className="z-20 max-w-xs pl-4 font-thin">
                    {testimonial.personTitle}
                  </ThemedH5>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

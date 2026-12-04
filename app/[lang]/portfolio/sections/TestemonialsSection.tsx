import Image from "next/image";
import { ThemedH2, ThemedP } from "@components/atoms/ThemedText";
import type { ComponentProps } from "@app-types/PageProps";

// Quote cards: the quote first, then a small photo with the name and title
export const TestemonialsSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-8 max-w-6xl">
      <ThemedH2 className="font-bold text-center">
        {content?.sectionTitle}
      </ThemedH2>
      <ul className="grid gap-6 md:grid-cols-2">
        {content?.testimonials.map((testimonial) => (
          <li
            key={testimonial.id}
            className="p-6 rounded-2xl sm:p-8 glass-morphism-panel">
            <figure className="flex flex-col justify-between h-full gap-6">
              <blockquote>
                <ThemedP className="text-lg italic">
                  {testimonial.testimonial}
                </ThemedP>
              </blockquote>
              <figcaption className="flex items-center gap-4">
                {/* The name is right next to it, so the photo is decorative */}
                <Image
                  src={testimonial.src}
                  alt=""
                  width={128}
                  height={128}
                  className="object-cover rounded-full size-14 shrink-0"
                />
                <span className="grid text-light-obsidian dark:text-dark-ice">
                  <span className="font-bold">{testimonial.person}</span>
                  <span className="text-sm text-light-charcoal dark:text-dark-glacier">
                    {testimonial.personTitle}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};

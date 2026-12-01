"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { InputWithLabel } from "./InputWithLabel";
import { ThemedH2, ThemedP, ThemedPLarge } from "@components/atoms/ThemedText";
import CallToActionButton, { SendCTA } from "@components/atoms/Buttons";

type Status = "idle" | "sending" | "success" | "error";

const emptyForm = { name: "", email: "", message: "" };

export const ContactformSection = ({ content, email }) => {
  const [status, setStatus] = useState<Status>("idle");
  const [formData, setFormData] = useState(emptyForm);
  const thankYouHeading = useRef<HTMLHeadingElement>(null);

  // Move focus to the confirmation, since the form it replaces is gone
  useEffect(() => {
    if (status === "success") thankYouHeading.current?.focus();
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setFormData(emptyForm);
  };

  return (
    <section
      data-scroll-target
      className="px-4 grid max-w-4xl mx-auto sm:px-6 lg:px-8 min-h-[calc(100vh-144px)] place-items-center">
      {status !== "success" ? (
        <div className="w-full">
          <ThemedH2 className="mb-4 text-center">{content.heading}</ThemedH2>
          <ThemedPLarge className="mb-6 text-center">
            {content.formDescription}
          </ThemedPLarge>

          <form
            className="w-full max-w-lg mx-auto"
            onSubmit={handleSubmit}>
            <InputWithLabel
              name="name"
              type="text"
              autoComplete="name"
              placeholder={content.namePlaceholder}
              formData={formData}
              setFormData={setFormData}>
              {content.nameLabel}
            </InputWithLabel>

            <InputWithLabel
              name="email"
              type="email"
              autoComplete="email"
              placeholder={content.emailPlaceholder}
              formData={formData}
              setFormData={setFormData}>
              {content.emailLabel}
            </InputWithLabel>

            <InputWithLabel
              name="message"
              type="textarea"
              placeholder={content.messagePlaceholder}
              formData={formData}
              setFormData={setFormData}>
              {content.messageLabel}
            </InputWithLabel>

            <div
              aria-live="polite"
              className="mb-4">
              {status === "error" && (
                <ThemedP className="p-3 rounded-lg border border-red-700 dark:border-red-400">
                  {content.errorMessage}{" "}
                  <a
                    className="underline font-bold"
                    href={`mailto:${email}`}>
                    {email}
                  </a>
                </ThemedP>
              )}
            </div>

            <SendCTA
              type="submit"
              disabled={status === "sending"}>
              <ThemedP>
                {status === "sending"
                  ? content.sendingButton
                  : content.submitButton}
              </ThemedP>
            </SendCTA>
          </form>
        </div>
      ) : (
        <div
          aria-live="polite"
          className="flex items-center justify-center w-full">
          <div className="relative flex flex-col items-center justify-center gap-8 p-8 rounded-3xl bg-light-mist dark:bg-dark-onyx shadow-xl max-w-xl">
            <h2
              ref={thankYouHeading}
              tabIndex={-1}
              className="text-light-obsidian dark:text-dark-ice sm:text-h2 text-h4 leading-h4 sm:leading-h2 text-center focus:outline-none">
              {content.thankYouHeading}
            </h2>
            <div className="text-center">
              <ThemedP>{content.thankYouLine1}</ThemedP>
              <ThemedP>{content.thankYouLine2}</ThemedP>
            </div>
            <Image
              className="animate-pulse"
              src="/images/logo/logo-lightmode.svg"
              alt=""
              width={200}
              height={200}
            />
            <CallToActionButton onClick={resetForm}>
              {content.confirmButton}
            </CallToActionButton>
          </div>
        </div>
      )}
    </section>
  );
};

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
import { track } from "@vercel/analytics";
import { Link } from "@i18n/routing";
import Image from "next/image";
import { InputWithLabel, fieldStyle, labelStyle } from "./InputWithLabel";
import { ThemedH3, ThemedP } from "@components/atoms/ThemedText";
import CallToActionButton, { SendCTA } from "@components/atoms/Buttons";

type Status = "idle" | "sending" | "success" | "error";

type PackageOption = { id: string; name: string };

// "fax" is the honeypot: hidden from people, but spam bots fill it in
const emptyForm = {
  name: "",
  business: "",
  email: "",
  phone: "",
  website: "",
  message: "",
  fax: "",
};

// The package buttons link here with ?pakke=<id>, e.g. /kontakt?pakke=start.
// The server renders without it (the page is static), and the browser
// fills it in right after load.
const subscribeToNothing = () => () => {};
const packageInUrl = () =>
  new URLSearchParams(window.location.search).get("pakke") ?? "";
const noPackageOnServer = () => "";

export const ContactformSection = ({
  content,
  email,
  packages,
}: {
  content: Record<string, any>;
  email: string;
  packages: PackageOption[];
}) => {
  const lang = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [formData, setFormData] = useState(emptyForm);
  const thankYouHeading = useRef<HTMLHeadingElement>(null);

  // The visitor's own choice wins. Until they pick one, use ?pakke=<id>.
  const [packageChoice, setPackageChoice] = useState<string | null>(null);
  const urlPackage = useSyncExternalStore(
    subscribeToNothing,
    packageInUrl,
    noPackageOnServer
  );
  const selectedPackage =
    packageChoice ??
    (packages.some((item) => item.id === urlPackage) ? urlPackage : "");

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
        body: JSON.stringify({ ...formData, package: selectedPackage, lang }),
      });
      setStatus(response.ok ? "success" : "error");
      if (response.ok) {
        // Conversion event. Only the package, nothing the visitor typed.
        track("Form submitted", { package: selectedPackage || "none" });
      }
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setFormData(emptyForm);
    setPackageChoice(null);
  };

  if (status === "success") {
    return (
      <section
        aria-live="polite"
        className="grid gap-6 p-6 text-center rounded-lg sm:p-10 justify-items-center glass-morphism-panel">
        <h2
          ref={thankYouHeading}
          tabIndex={-1}
          className="font-bold text-balance text-light-obsidian dark:text-dark-ice sm:text-h3 sm:leading-h3 text-h4 leading-h4 focus:outline-none">
          {content.thankYouHeading}
        </h2>
        <div className="grid gap-2">
          <ThemedP>{content.thankYouLine1}</ThemedP>
          <ThemedP>{content.thankYouLine2}</ThemedP>
        </div>
        <Image
          className="animate-pulse"
          src="/images/logo/logo-lightmode.svg"
          alt=""
          width={120}
          height={120}
        />
        <CallToActionButton onClick={resetForm}>
          {content.confirmButton}
        </CallToActionButton>
      </section>
    );
  }

  return (
    <section className="grid gap-6 p-6 rounded-lg sm:p-8 glass-morphism-panel">
      <div className="grid gap-2">
        <ThemedH3
          as="h2"
          className="font-bold">
          {content.heading}
        </ThemedH3>
        <ThemedP>{content.formDescription}</ThemedP>
      </div>

      <form
        className="grid gap-5 sm:grid-cols-2"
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
          name="business"
          type="text"
          autoComplete="organization"
          placeholder={content.businessPlaceholder}
          formData={formData}
          setFormData={setFormData}>
          {content.businessLabel}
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
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={content.phonePlaceholder}
          optionalLabel={content.optional}
          formData={formData}
          setFormData={setFormData}>
          {content.phoneLabel}
        </InputWithLabel>

        {/* type="text", because type="url" rejects addresses without https:// */}
        <InputWithLabel
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder={content.websitePlaceholder}
          optionalLabel={content.optional}
          formData={formData}
          setFormData={setFormData}>
          {content.websiteLabel}
        </InputWithLabel>

        <div>
          <label
            htmlFor="package"
            className={labelStyle}>
            {content.packageLabel}
          </label>
          <select
            id="package"
            name="package"
            value={selectedPackage}
            onChange={(e) => setPackageChoice(e.target.value)}
            className={`${fieldStyle} h-10.5`}>
            <option value="">{content.packageNotSure}</option>
            {packages.map((item) => (
              <option
                key={item.id}
                value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <InputWithLabel
          name="message"
          type="textarea"
          placeholder={content.messagePlaceholder}
          formData={formData}
          setFormData={setFormData}
          className="sm:col-span-2">
          {content.messageLabel}
        </InputWithLabel>

        {/* Honeypot. Hidden from view and from screen readers. */}
        <div
          aria-hidden="true"
          className="absolute overflow-hidden -left-[9999px] w-px h-px">
          <label htmlFor="fax">{content.honeypotLabel}</label>
          <input
            id="fax"
            name="fax"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.fax}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, fax: e.target.value }))
            }
          />
        </div>

        <div
          aria-live="polite"
          className="sm:col-span-2">
          {status === "error" && (
            <ThemedP className="p-3 border border-red-700 rounded-lg dark:border-red-400">
              {content.errorMessage}{" "}
              <a
                className="font-bold underline"
                href={`mailto:${email}`}>
                {email}
              </a>
            </ThemedP>
          )}
        </div>

        <p className="text-sm sm:col-span-2 text-light-charcoal dark:text-dark-glacier">
          {content.privacyNote}{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-4 hover:no-underline">
            {content.privacyLink}
          </Link>
          .
        </p>

        <SendCTA
          type="submit"
          disabled={status === "sending"}
          className="sm:col-span-2 justify-self-start">
          <ThemedP>
            {status === "sending"
              ? content.sendingButton
              : content.submitButton}
          </ThemedP>
        </SendCTA>
      </form>
    </section>
  );
};

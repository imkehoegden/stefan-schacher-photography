import Button from "@/components/elements/Button";
import { sendContactForm } from "@/lib/actions/contact";

import type { Locale } from "@/types/locale";

type ContactFormProps = {
  locale: Locale;
  description: string | null;
  nameLabel: string;
  subjectLabel: string;
  emailLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitButtonLabel: string;
  successMessage: string;
  requiredFieldMessage: string;
  invalidEmailMessage: string;
  errorMessage: string;
  status?: string;
};

export default function ContactForm({
  locale,
  description,
  nameLabel,
  subjectLabel,
  emailLabel,
  messageLabel,
  messagePlaceholder,
  submitButtonLabel,
  successMessage,
  requiredFieldMessage,
  invalidEmailMessage,
  errorMessage,
  status,
}: ContactFormProps) {
  //   console.log("Name:", nameLabel);
  //   console.log("Subject:", subjectLabel);
  //   console.log("Email:", emailLabel);
  //   console.log("Message:", messageLabel);
  return (
    <section className="mx-auto max-w-[700px]">
      {description && <p className="mb-8 text-center">{description}</p>}

      <form action={sendContactForm} className="flex flex-col gap-4">
        {" "}
        {/* action = Next.js server action */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label> {/* Honeypot */}
          <input
            type="text"
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <input type="hidden" name="locale" value={locale} />
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="flex flex-col gap-1">
            {nameLabel}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            className="border px-3 py-2"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="subject" className="flex flex-col gap-1">
            {subjectLabel}
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            maxLength={150}
            required
            className="border px-3 py-2"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="flex flex-col gap-1">
            {emailLabel}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
            className="border px-3 py-2"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="message" className="flex flex-col gap-1">
            {messageLabel}
          </label>
          <textarea
            id="message"
            name="message"
            placeholder={messagePlaceholder}
            maxLength={5000}
            rows={8}
            required
            className="border px-3 py-2"
          />
        </div>
        {status === "success" && (
          <p role="status" className="text-green-500 mb-4">
            {successMessage}
          </p>
        )}
        {status === "validation" && (
          <p role="alert" className="text-red-500 mb-4">
            {requiredFieldMessage}
          </p>
        )}
        {status === "invalid-email" && (
          <p role="alert" className="text-red-500 mb-4">
            {invalidEmailMessage}
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-red-500 mb-4">
            {errorMessage}
          </p>
        )}
        <Button type="submit">{submitButtonLabel}</Button>
      </form>
    </section>
  );
}

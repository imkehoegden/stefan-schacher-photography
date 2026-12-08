import { sendContactForm } from "@/lib/actions/contact";

type ContactFormProps = {
  heading: string;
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
};

export default function ContactForm({
  heading,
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
}: ContactFormProps) {
  return (
    <section className="mx-auto max-w-[700px]">
      <h2 className="mb-4 text-2xl font-light text-center">{heading}</h2>

      {description && <p className="mb-8 text-center">{description}</p>}

      <form action={sendContactForm} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          {nameLabel}
          <input
            type="text"
            name="name"
            required
            className="border px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          {subjectLabel}
          <input
            type="text"
            name="subject"
            required
            className="border px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          {emailLabel}
          <input
            type="email"
            name="email"
            required
            className="border px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          {messageLabel}
          <textarea
            name="message"
            placeholder={messagePlaceholder}
            rows={8}
            required
            className="border px-3 py-2"
          />
        </label>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

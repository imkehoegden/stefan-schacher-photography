"use server"; // resend requires server actions

import { z } from "zod";
import { redirect } from "next/navigation";
import { Resend } from "resend";

import type { Locale } from "@/types/locale";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  subject: z.string().trim().min(1).max(150),
  email: z.string().trim().min(1).email().max(254),
  message: z.string().trim().min(1).max(5000),
});

export const sendContactForm = async (formData: FormData) => {
  const localeValue = formData.get("locale"); // The get() method of the FormData interface returns the first value associated with a given key within a FormData object.

  // check that locale is not null or a file
  const locale: Locale = localeValue === "en" ? "en" : "de";

  const website = formData.get("website");

  if (typeof website === "string" && website.trim() !== "") {
    redirect(`/${locale}/contact?status=success`);
  }

  const getString = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };

  const rawData = {
    name: getString("name"),
    subject: getString("subject"),
    email: getString("email"),
    message: getString("message"),
  };

  const validation = contactSchema.safeParse(rawData); // zod method safeParse() returns an object with the kes success (true or false) and the data as nested object

  if (!validation.success) {
    redirect(`/${locale}/contact?status=validation`);
  }

  const { name, subject, email, message } = validation.data;

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!resendApiKey || !contactEmail) {
    console.log("Resend is not configured correctly.");
    redirect(``);
  }

  const resend = new Resend(resendApiKey);

  let sendFailed = false;

  try {
    const { error } = await resend.emails.send({
      from: `Fotograf Stefan Schacher <hallo@stefanschacher.de>`,
      to: contactEmail,
      replyTo: email,
      subject: `Kontaktformular: ${subject.replace(/[\r\n]/g, " ")}`,
      text: `
      Neue Kontaktanfrage
      
      Name: ${name}
      E-Mail: ${email}
      Betreff: ${subject}
      
      Nachricht: ${message}
      `,
    });

    if (error) {
      console.error("Resend error", error);
      sendFailed = true;
    }
  } catch (error) {
    console.error("Email sending failed", error);
    sendFailed = true;
  }

  if (sendFailed) {
    redirect(`/${locale}/contact?status=error`);
  }

  redirect(`/${locale}/contact?status=success`);
};

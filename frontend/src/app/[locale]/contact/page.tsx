import Heading from "@/components/blocks/Heading";
import ContactForm from "@/components/contact/ContactForm";

import { getContactForm } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";

type ContactProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function Contact({ params }: ContactProps) {
  const { locale } = await params;

  const contactPage = await getContactForm(locale);

  console.log(contactPage);

  return (
    <>
      <Heading title={contactPage.title} />
      <ContactForm {...contactPage.ContactForm} />
      {/* With the spread operator, I can pass all properties of an object as props to a React component. Instead of: 
      heading={contactPage.contactForm.heading}
      description={contactPage.contactForm.description}
      nameLabel={contactPage.contactForm.nameLabel}
      and so on*/}
    </>
  );
}

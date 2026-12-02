import Section from "../layout/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <Section id="contact" className="border-b-0">
      <SectionHeading index={5} label="Contact" title="Let's build something." />

      <Reveal className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <ContactInfo />
        </div>

        <div className="rounded-xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
          <ContactForm />
        </div>
      </Reveal>
    </Section>
  );
}

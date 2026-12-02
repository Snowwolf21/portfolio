import Section from "../layout/Section";
import SectionHeading from "../ui/SectionHeading";
import ProjectGrid from "./ProjectGrid";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        index={2}
        label="Work"
        title="Selected work."
        subtitle="Business tools built end to end: data, state, auth and UI."
      />
      <ProjectGrid />
    </Section>
  );
}

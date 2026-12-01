import WorkExperienceComponent from "./WorkExperienceComponent.tsx";
import EducationComponent from "./EducationComponent.tsx";
import "./Sections.css";

// Work history gets its own section right after the projects —
// it used to hide behind a tab inside "About".
export function ExperienceSection() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <h5 className="text_light">Where I've worked</h5>
      <div className="container about_content">
        <WorkExperienceComponent />
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education">
      <h2>Education</h2>
      <h5 className="text_light">Degree &amp; certifications</h5>
      <div className="container about_content">
        <EducationComponent />
      </div>
    </section>
  );
}

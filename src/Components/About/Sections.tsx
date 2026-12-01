import WorkExperienceComponent from "./WorkExperienceComponent.tsx";
import EducationComponent from "./EducationComponent.tsx";
import "./Sections.css";

// Work history and education side by side, right after the projects.
export default function ExperienceSection() {
  return (
    <section id="experience">
      <h2>Experience &amp; Education</h2>
      <h5 className="text_light">Where I've worked and studied</h5>
      <div className="container about_content resume_grid">
        <div className="resume_col">
          <span className="about-label">EXPERIENCE</span>
          <WorkExperienceComponent />
        </div>
        <div className="resume_col" id="education">
          <span className="about-label">EDUCATION</span>
          <EducationComponent />
        </div>
      </div>
    </section>
  );
}

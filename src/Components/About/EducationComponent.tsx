import "./EducationComponent.css";
import OrgLogo, { LogoKey } from "./OrgLogo";
import { FiArrowUpRight } from "react-icons/fi";

import { trackSpotlight } from "../../utils/spotlight";

interface IProps {}

interface ITraining {
  icon: string;
  logo?: LogoKey;
  title: string;
  period?: string;
  description: string;
  link?: string;
}

const trainings: ITraining[] = [
  {
    icon: "🤖",
    logo: "imperious",
    title: "AI Diploma — Imperious University of America",
    period: "Jul 2024 – Feb 2025",
    description: "Python, data analysis, data science, machine learning and deep learning.",
  },
  {
    icon: "💻",
    title: "Front-End Diploma — SEFF",
    period: "Dec 2022 – Mar 2023",
    description: "4-month front-end web development diploma, graduated with a 99.38% score.",
  },
  {
    icon: "⚛️",
    logo: "route",
    title: "Front-End Diploma — Route",
    period: "Feb – Jun 2021",
    description: "Front-End development with React.js.",
  },
  {
    icon: "📊",
    logo: "depi",
    title: "IBM Data Scientist — DEPI",
    period: "Apr – Oct 2024",
    description: "159-hour Digital Egypt Pioneers track by the Ministry of ICT: Python, EDA and Machine Learning.",
  },
  {
    icon: "🧪",
    logo: "instant",
    title: "Data Science & AI Diploma — Instant Software Solutions",
    period: "Aug 2024 – Jan 2025",
    description: "120-hour diploma: Data Science, Machine Learning and Deep Learning.",
  },
  {
    icon: "🌐",
    logo: "ccna",
    title: "CCNAv7: Introduction to Networks — Cisco",
    period: "Oct 2023",
    description: "Networking fundamentals, IPv4/IPv6 addressing, routing and switching.",
  },
];

const EducationComponent = ({}: IProps) => {
  return (
    <div className="education lux_card" onMouseMove={trackSpotlight}>
      <article className="edu_degree">
        <OrgLogo logo="aast" fallback="🎓" className="edu_degree_icon" />
        <div className="edu_degree_body">
          <span className="edu_degree_type">B.Sc. in Engineering</span>
          <h4>Electronics &amp; Communications Engineering</h4>
          <span className="edu_school">
            Arab Academy for Science, Technology &amp; Maritime Transport (AAST)
          </span>
          <span className="edu_period">Sep 2019 – Jan 2025</span>
        </div>
      </article>

      <p className="edu_grad_note">
        Graduation project: <strong>Vectos (formerly ShoesFit)</strong> — graded A+.{" "}
        <a href="#venture" onClick={() => window.dispatchEvent(new Event("open-venture"))}>
          Read the case study
        </a>
      </p>

      <div className="edu_trainings">
        <h4 className="edu_section_title">
          Certifications &amp; Training
        </h4>
        <div className="edu_trainings_grid">
          {trainings.map((t) => (
            <div className="edu_training" key={t.title}>
              <OrgLogo
                logo={t.logo}
                fallback={t.icon}
                className="edu_training_icon"
              />
              <div>
                <h5>{t.title}</h5>
                {t.period && <span className="edu_period">{t.period}</span>}
                <p>{t.description}</p>
                {t.link && (
                  <a
                    className="edu_verify"
                    href={t.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Verify certificate <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationComponent;

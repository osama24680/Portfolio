import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiRedux,
  SiReactrouter,
  SiGraphql,
  SiJsonwebtokens,
  SiSass,
  SiTailwindcss,
  SiMui,
  SiStyledcomponents,
  SiFramer,
  SiGit,
  SiGithub,
  SiFigma,
  SiAdobephotoshop,
  SiFirebase,
  SiSanity,
  SiReactquery,
  SiAxios,
  SiStrapi,
  SiWordpress,
  SiElementor,
} from "react-icons/si";
import { TbRegex, TbAtom2 } from "react-icons/tb";

import {
  MdOutlineHub,
  MdApi,
  MdRule,
} from "react-icons/md";
import { trackSpotlight } from "../../utils/spotlight";
import "./Experience.css";

const core = [
  { name: "React.js", note: "Component architecture", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", note: "SSR, SSG & routing", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "TypeScript", note: "Type-safe, scalable code", Icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", note: "ES6+", Icon: SiJavascript, color: "#F7DF1E" },
];

const groups = [
  {
    id: "state",
    number: "02",
    title: "State, Data & Forms",
    caption: "Predictable data flow, from API to screen.",
    skills: [
      { name: "Redux Toolkit", Icon: SiRedux, color: "#764ABC" },
      { name: "RTK Query", Icon: SiRedux, color: "#764ABC" },
      { name: "TanStack Query", Icon: SiReactquery, color: "#FF4154" },
      { name: "Context API", Icon: MdOutlineHub, color: "#61DAFB" },
      { name: "React Router", Icon: SiReactrouter, color: "#CA4245" },
      { name: "Axios", Icon: SiAxios, color: "#8a63f5" },
      { name: "REST APIs", Icon: MdApi, color: "#4db5ff" },
      { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
      { name: "JWT", Icon: SiJsonwebtokens, color: "#d63aff" },
      { name: "Yup", Icon: MdRule, color: "#4ade80" },
      { name: "Regex", Icon: TbRegex, color: "#fbbf24" },
    ],
  },
  {
    id: "style",
    number: "03",
    title: "UI, Styling & Motion",
    caption: "Scalable components, pixel-perfect and alive.",
    skills: [
      { name: "Atomic Design", Icon: TbAtom2, color: "#61DAFB" },
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: SiCss3, color: "#2965F1" },
      { name: "Sass", Icon: SiSass, color: "#CC6699" },
      { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Material UI", Icon: SiMui, color: "#007FFF" },
      { name: "styled-components", Icon: SiStyledcomponents, color: "#DB7093" },
      { name: "Framer Motion", Icon: SiFramer, color: "#ffffff" },
    ],
  },
  {
    id: "tools",
    number: "04",
    title: "Tools & Platforms",
    caption: "Design to deploy, under version control.",
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
      { name: "Photoshop", Icon: SiAdobephotoshop, color: "#31A8FF" },
      { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
      { name: "Sanity", Icon: SiSanity, color: "#F03E2F" },
      { name: "Strapi", Icon: SiStrapi, color: "#8E75FF" },
      { name: "WordPress", Icon: SiWordpress, color: "#21759B" },
      { name: "Elementor", Icon: SiElementor, color: "#E2498A" },
    ],
  },
];

export default function Experience() {
  return (
    <section id="skills">
      <h2>Skills &amp; Toolkit</h2>
      <h5 className="text_light">The tools I craft with</h5>

      <div className="container skills_bento">
        <article className="lux_card lux_lift bento_card bento_core" onMouseMove={trackSpotlight}>
          <div className="bento_head">
            <span className="bento_number">01</span>
            <div>
              <h3>Core Stack</h3>
              <p>My daily drivers for building modern, production-ready web apps.</p>
            </div>
          </div>

          <div className="core_grid">
            {core.map(({ name, note, Icon, color }) => (
              <div className="core_tile" key={name} style={{ "--brand": color }}>
                <Icon className="core_icon" />
                <div>
                  <h4>{name}</h4>
                  <small>{note}</small>
                </div>
              </div>
            ))}
          </div>
        </article>

        {groups.map((group) => (
          <article
            className={`lux_card lux_lift bento_card bento_${group.id}`}
            key={group.id}
            onMouseMove={trackSpotlight}
          >
            <div className="bento_head">
              <span className="bento_number">{group.number}</span>
              <div>
                <h3>{group.title}</h3>
                <p>{group.caption}</p>
              </div>
            </div>

            <div className="skill_chips">
              {group.skills.map(({ name, Icon, color }) => (
                <span className="skill_chip" key={name} style={{ "--brand": color }}>
                  <Icon /> {name}
                </span>
              ))}
            </div>
          </article>
        ))}

      </div>
    </section>
  );
}

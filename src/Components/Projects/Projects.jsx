import { useState } from "react";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { SiBehance } from "react-icons/si";
import { trackSpotlight } from "../../utils/spotlight";
import taskflowCover from "../../assets/projects/taskflow.webp";
import cinaflixCover from "../../assets/projects/cinaflix.webp";
import vendoraCover from "../../assets/projects/vendora.webp";
import vectosCover from "../../assets/projects/vectos.webp";
import emcCover from "../../assets/projects/emc.webp";
import "./Projects.css";

// Covers are served from the old portfolio's Sanity CDN, resized on the fly.
const sanity = (file) =>
  `https://cdn.sanity.io/images/7kjix88h/production/${file}?w=900&fit=max&auto=format`;

const projects = [
  {
    title: "Taskflow — Full-Stack Todo App",
    description:
      "A full-stack task manager on a Strapi 5 REST API — JWT auth with protected routes, add / edit / delete in modals, server-side pagination & sorting, and validated forms. Redesigned with a dark aqua-violet UI and an 86% smaller bundle.",
    cover: taskflowCover,
    tags: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Strapi 5",
      "Tailwind CSS",
      "React Hook Form",
      "Yup",
      "JWT Auth",
    ],
    category: "React",
    live: "https://to-do-full-app.vercel.app",
    github: "https://github.com/osama24680/ToDo-Full-App",
  },
  {
    title: "CinaFlix",
    description:
      "A movie platform integrating 12 TMDB endpoints — search, categories, trending movies and series, with authentication and protected routes.",
    cover: cinaflixCover,
    tags: [
      "React",
      "React Router",
      "Axios",
      "TMDB API",
      "Material UI",
      "Framer Motion",
      "Joi",
      "Sass",
    ],
    category: "React",
    live: "https://cinaflix.pages.dev/",
    github: "https://github.com/osama24680/cinaFlix",
  },

  {
    title: "Vendora — Multi-Category E-commerce",
    description:
      "A full storefront on Next.js 16 and React 19 — a full-screen collection hero with WebGL hover particles, editorial categories, campaign banners and Trending / New / Handpicked product rows, plus Quick View and a \"Complete the look\" bundle. Underneath: NextAuth, cart, wishlist, cash or Stripe checkout, URL-driven filters, \"use cache\" data and Suspense streaming with skeletons.",
    cover: vendoraCover,
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "NextAuth",
      "React Hook Form",
      "Zod",
      "shadcn/ui",
      "Stripe",
      "WebGL",
    ],
    category: "Next",
    live: "https://fresh-cart-tau-liard.vercel.app",
    github: "https://github.com/osama24680/Vendora",
  },
  {
    title: "Vectos — Smart-Shoe Health Platform",
    description:
      "The web platform of Vectos, our funded smart-shoe startup — a live dashboard streaming heart rate, SpO₂, temperature and fall detection from the shoe's sensors, connected to Flask ML models for calorie, stress and sleep predictions.",
    cover: vectosCover,
    tags: [
      "React",
      "Recharts",
      "ThingSpeak API",
      "Context API",
      "Axios",
      "Flask ML API",
      "EmailJS",
    ],
    category: "React",
    live: "https://vectos-taupe.vercel.app",
    github: "https://github.com/osama24680/Vectos",
  },
  {
    title: "Vera",
    description:
      "A blog system where readers browse articles across categories and join the conversation with comments.",
    cover: sanity("a0d397fd4c6dd521fc89998d2059c04a34b7c3f6-5000x3000.jpg"),
    tags: [
      "Next.js",
      "TypeScript",
      "GraphQL",
      "Tailwind CSS",
      "Sass",
      "tsParticles",
    ],
    category: "Next",
    live: "https://vera-green.vercel.app/",
    github: "https://github.com/osama24680/Vera",
  },
  {
    title: "EMC — BIM & Engineering Company",
    description:
      "The corporate website of EMC, a BIM and engineering firm working across the Gulf and Egypt — built at iFikra from a Figma design into responsive WordPress pages with Elementor.",
    cover: emcCover,
    tags: ["WordPress", "Elementor", "Figma", "Responsive Design", "Custom CSS"],
    category: "WordPress",
    live: "https://royalblue-lark-781718.hostingersite.com",
  },
];

const filters = [
  { id: "All", label: "All" },
  { id: "React", label: "React.js" },
  { id: "Next", label: "Next.js" },
  { id: "WordPress", label: "WordPress" },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects">
      <h2>Projects</h2>
      <p className="text_light">Things I've built</p>

      <div className="container">
        <div className="project_filters">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              className={`project_filter ${filter === id ? "active" : ""}`}
              onClick={() => setFilter(id)}
            >
              {label}
              <span>
                {id === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === id).length}
              </span>
            </button>
          ))}
        </div>

        <div className="projects_grid">
          {visible.map((project) => (
            <article
              key={project.title}
              className="lux_card lux_lift project_card"
              onMouseMove={trackSpotlight}
            >
              <div className="project_cover">
                <img src={project.cover} alt={project.title} loading="lazy" />
              </div>

              <div className="project_body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project_tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project_links">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project_live"
                    >
                      Live Demo <FiArrowUpRight />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project_code"
                    >
                      <FiGithub /> Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          href="https://www.behance.net/osamameaghed"
          target="_blank"
          rel="noreferrer"
          className="lux_card design_cta"
          onMouseMove={trackSpotlight}
        >
          <span className="design_cta_icon">
            <SiBehance />
          </span>
          <span className="design_cta_text">
            <strong>I also design</strong>
            <small>Ads, posters, photo manipulation and low-poly illustration</small>
          </span>
          <span className="design_cta_btn">
            View on Behance <FiArrowUpRight />
          </span>
        </a>
      </div>
    </section>
  );
}

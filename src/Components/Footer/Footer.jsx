import { BsLinkedin, BsGithub } from "react-icons/bs";
import { SiUpwork, SiBehance } from "react-icons/si";
import { FiArrowUp, FiMail } from "react-icons/fi";
import { trackSpotlight } from "../../utils/spotlight";
import "./Footer.css";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience & Education" },
  { href: "#skills", label: "Skills" },
  { href: "#venture", label: "Venture" },
  { href: "#contact", label: "Contact" },
  { href: "/gallery", label: "Design gallery" },
];

const socials = [
  { href: "https://www.linkedin.com/in/osama-megahed-887b76201/", label: "LinkedIn", Icon: BsLinkedin, color: "#0A66C2" },
  { href: "https://github.com/osama24680", label: "GitHub", Icon: BsGithub, color: "#ffffff" },
  { href: "https://www.upwork.com/freelancers/~01cce0d0675a271639", label: "Upwork", Icon: SiUpwork, color: "#14a800" },
  { href: "https://www.behance.net/osamameaghed", label: "Behance", Icon: SiBehance, color: "#1769ff" },
];

export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="lux_card footer_card" onMouseMove={trackSpotlight}>
          <div className="footer_grid">
            <div className="footer_brand">
              <a href="#header" className="footer_logo">
                Osama Megahed<span>.</span>
              </a>
              <p>
                Front-End Developer (React &amp; Next.js). I turn ideas into working
                products, from the circuit board to the browser.
              </p>
              <a href="mailto:osamamegahed2468@gmail.com" className="footer_mail">
                <FiMail /> osamamegahed2468@gmail.com
              </a>
            </div>

            <div className="footer_col" role="navigation" aria-label="Footer">
              <h4>Navigate</h4>
              <ul className="footer_links">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer_col">
              <h4>Connect</h4>
              <ul className="footer_socials">
                {socials.map(({ href, label, Icon, color }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" style={{ "--brand": color }}>
                      <span className="footer_social_icon">
                        <Icon />
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer_bottom">
            <small>© {new Date().getFullYear()} Osama Megahed. All rights reserved.</small>
            <a href="#header" className="footer_top" aria-label="Back to top">
              Back to top <FiArrowUp />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

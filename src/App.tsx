import React, { useEffect } from "react";
import Header from "./Components/Header/Header.jsx";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Projects from "./Components/Projects/Projects.jsx";
import { ExperienceSection, EducationSection } from "./Components/About/Sections.tsx";
import Skills from "./Components/Experience/Experience.jsx";
import Venture from "./Components/Venture/Venture.jsx";
import Testimonial from "./Components/Testimonial/Testimonial.jsx";
import Contact from "./Components/Contact/Contact.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import ScrollProgress from "./Components/ScrollProgress/ScrollProgress.jsx";
import CommandPalette from "./Components/CommandPalette/CommandPalette.jsx";
import Cursor from "./Components/Cursor/Cursor.jsx";
import { useScrollReveal } from "./utils/useScrollReveal";
import { consoleGreeting } from "./utils/consoleGreeting";

function App() {
  useScrollReveal();
  useEffect(consoleGreeting, []);

  return (
    <div>
      <ScrollProgress />
      <Cursor />
      <CommandPalette />
      <Header />
      <Navbar />
      <Projects />
      <ExperienceSection />
      <Skills />
      <Venture />
      <EducationSection />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  );
}
export default App;

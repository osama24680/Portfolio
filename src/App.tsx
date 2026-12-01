import React, { useEffect } from "react";
import Header from "./Components/Header/Header.jsx";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Projects from "./Components/Projects/Projects.jsx";
import ExperienceSection from "./Components/About/Sections.tsx";
import Skills from "./Components/Experience/Experience.jsx";
import Venture from "./Components/Venture/Venture.jsx";
import Testimonial from "./Components/Testimonial/Testimonial.jsx";
import Contact from "./Components/Contact/Contact.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import ScrollProgress from "./Components/ScrollProgress/ScrollProgress.jsx";
import CommandPalette from "./Components/CommandPalette/CommandPalette.jsx";
import { consoleGreeting } from "./utils/consoleGreeting";

function App() {
  useEffect(consoleGreeting, []);

  return (
    <div>
      <ScrollProgress />
      <CommandPalette />
      <Header />
      <Navbar />
      <main>
      <Projects />
      <ExperienceSection />
      <Skills />
      <Venture />
      <Testimonial />
      <Contact />
      </main>
      <Footer />
    </div>
  );
}
export default App;

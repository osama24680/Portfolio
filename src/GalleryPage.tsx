import { FiArrowLeft } from "react-icons/fi";
import Gallery from "./Components/Gallery/Gallery.jsx";

export default function GalleryPage() {
  document.title = "Design Gallery — Osama Megahed";

  return (
    <div>
      <div className="container" style={{ paddingTop: "2rem" }}>
        <a href="/" className="outlineBtn" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
          <FiArrowLeft /> Back to portfolio
        </a>
      </div>
      <Gallery />
    </div>
  );
}

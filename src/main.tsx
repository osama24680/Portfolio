import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import GalleryPage from "./GalleryPage";
import "./index.css";

// the design gallery lives on its own page so the main page stays focused on front-end work
const isGallery = window.location.pathname.replace(/\/+$/, "") === "/gallery";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>{isGallery ? <GalleryPage /> : <App />}</React.StrictMode>,
);

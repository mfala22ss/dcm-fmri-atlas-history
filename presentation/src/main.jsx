import { createRoot } from "react-dom/client";
import "@fontsource-variable/schibsted-grotesk/wght.css";
import "./styles.css";
import App from "./App.jsx";
import { SLIDES } from "./slides/index.js";

createRoot(document.getElementById("root")).render(<App slides={SLIDES} />);

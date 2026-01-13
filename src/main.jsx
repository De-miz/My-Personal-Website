import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/index.css";
import "./css/App.css";
import App from "./App.jsx";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";

// Add all free icons to the library
library.add(fas, fab, far);

createRoot(document.getElementById("root")).render(
<StrictMode>
    <App />
</StrictMode>
);
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { site } from "./site";
import "./styles.css";

document.title = site.name;

const description = document.createElement("meta");
description.name = "description";
description.content = site.bio;
document.head.append(description);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

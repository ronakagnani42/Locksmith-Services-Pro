import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { injectLocalBusinessSchema } from "@/lib/structured-data";

if (!document.querySelector("script[data-prerendered]")) injectLocalBusinessSchema();
createRoot(document.getElementById("root")!).render(<App />);

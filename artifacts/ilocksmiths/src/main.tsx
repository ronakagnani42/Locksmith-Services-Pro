import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { injectLocalBusinessSchema } from "@/lib/structured-data";

injectLocalBusinessSchema();
createRoot(document.getElementById("root")!).render(<App />);

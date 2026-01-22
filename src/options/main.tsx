import React from "react";
import ReactDOM from "react-dom/client";
import { Jar } from "./Jar";
import "../styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="app">
      <Jar />
    </div>
  </React.StrictMode>
);


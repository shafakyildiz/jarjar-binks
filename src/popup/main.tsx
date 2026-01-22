import React from "react";
import ReactDOM from "react-dom/client";
import { Popup } from "./Popup";
import "../styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="app popup">
      <Popup />
    </div>
  </React.StrictMode>
);


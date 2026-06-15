import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import "./styles/global.css";

import "./components/Charts/Charts.css";

import App from "./App";
import HealthWake from "./components/HealthWake/HealthWake";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <HealthWake>
      <App />
    </HealthWake>
  </React.StrictMode>
);
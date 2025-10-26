import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// The entry point for the React application. It attaches the App
// component to the root element defined in index.html. StrictMode
// helps highlight potential issues in development without affecting
// production builds.
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

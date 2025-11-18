import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { AnnouncementProvider } from "./contexts/AnnouncementContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AnnouncementProvider>
        <App />
      </AnnouncementProvider>
    </BrowserRouter>
  </React.StrictMode>
);
